// Runs every file in supabase/migrations against a real Postgres database inside
// the test, then checks who can see and change what. New modules are covered by
// the "every table" tests automatically.
import { readdirSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, test } from "vitest";

const ALICE = "00000000-0000-0000-0000-00000000000a";
const BOB = "00000000-0000-0000-0000-00000000000b";
const folder = new URL("../supabase/migrations/", import.meta.url);

let db: PGlite;
let tables: string[];

/** Runs SQL the way Supabase would for this visitor. Null means signed out. */
async function as(user: string | null, sql: string) {
  return db.transaction(async (tx) => {
    await tx.query("select set_config('request.jwt.claim.sub', $1, true)", [user ?? ""]);
    await tx.exec(`set local role ${user ? "authenticated" : "anon"}`);
    return tx.query<Record<string, unknown>>(sql);
  });
}

beforeAll(async () => {
  db = await PGlite.create();
  // The parts of Supabase that migrations rely on, including its open default
  // permissions, so a migration that forgets to lock a table fails here.
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    insert into auth.users values ('${ALICE}'), ('${BOB}');
  `);
  const files = readdirSync(folder).filter((name) => name.endsWith(".sql")).sort();
  // Twice, because people will paste a file more than once.
  for (const name of [...files, ...files]) await db.exec(readFileSync(new URL(name, folder), "utf8"));

  const found = await db.query<{ name: string }>(
    `select c.relname as name from pg_class c
     where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p', 'v', 'm')`,
  );
  tables = found.rows.map((row) => row.name);
});

describe("every table", () => {
  test("has row-level security switched on", async () => {
    expect(tables.length).toBeGreaterThan(0);
    const open = await db.query(
      `select relname from pg_class
       where relnamespace = 'public'::regnamespace and relkind in ('r', 'p', 'v', 'm')
         and not relrowsecurity`,
    );
    expect(open.rows).toEqual([]);
  });

  test("refuses signed-out visitors", async () => {
    for (const table of tables) {
      await expect(as(null, `select * from public."${table}"`), table).rejects.toThrow(
        /permission denied/,
      );
    }
  });

  test("has rules that all check who is signed in", async () => {
    const policies = await db.query<{ policyname: string; rule: string }>(
      `select policyname, coalesce(qual, with_check) as rule from pg_policies
       where schemaname = 'public'`,
    );
    for (const { policyname, rule } of policies.rows) expect(rule, policyname).toContain("auth.uid()");
  });
});

describe("subscriptions", () => {
  beforeAll(async () => {
    await as(
      ALICE,
      `insert into public.subscriptions (name, amount_cents, period) values ('Alice gym', 100, 'monthly')`,
    );
  });

  test("owners see their own records", async () => {
    expect((await as(ALICE, "select name from public.subscriptions")).rows).toEqual([
      { name: "Alice gym" },
    ]);
  });

  test("another signed-in person cannot see, change, or delete them", async () => {
    expect((await as(BOB, "select * from public.subscriptions")).rows).toEqual([]);
    expect((await as(BOB, "update public.subscriptions set name = 'x' returning id")).rows).toEqual([]);
    expect((await as(BOB, "delete from public.subscriptions returning id")).rows).toEqual([]);
    expect((await as(ALICE, "select name from public.subscriptions")).rows).toHaveLength(1);
  });

  test("nobody can create a record in someone else's name, or give one away", async () => {
    await expect(
      as(
        BOB,
        `insert into public.subscriptions (user_id, name, amount_cents, period)
         values ('${ALICE}', 'Planted', 1, 'monthly')`,
      ),
    ).rejects.toThrow(/row-level security/);
    await expect(as(ALICE, `update public.subscriptions set user_id = '${BOB}'`)).rejects.toThrow(
      /row-level security/,
    );
  });

  test("the database refuses values the form would refuse", async () => {
    for (const values of ["(' ', 1, 'monthly')", "('A', -1, 'monthly')", "('A', 1, 'weekly')"]) {
      await expect(
        as(ALICE, `insert into public.subscriptions (name, amount_cents, period) values ${values}`),
      ).rejects.toThrow(/check constraint/);
    }
  });
});
