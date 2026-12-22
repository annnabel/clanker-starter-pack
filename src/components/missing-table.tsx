/** Shown when a module's SQL file has not been run in Supabase yet. */
export function MissingTable({ file }: { file: string }) {
  return (
    <section className="card stack">
      <h2>One step left: create the table</h2>
      <p>
        The app is connected to Supabase, but this module has nowhere to store records yet.
      </p>
      <ol>
        <li>
          In your GitHub repository, open <code>{file}</code> and copy everything in it.
        </li>
        <li>In Supabase, open the SQL editor, paste it, and press Run.</li>
        <li>Refresh this page.</li>
      </ol>
    </section>
  );
}
