import { expect, test } from "vitest";
import { toCsv } from "./csv";

test("quotes commas, quotation marks, and line breaks", () => {
  expect(toCsv(["a"], [['x, "y"\nz']])).toBe('\uFEFFa\r\n"x, ""y""\nz"\r\n');
});

test("stops text being run as a spreadsheet formula, but leaves numbers alone", () => {
  expect(toCsv(["a", "b"], [["=1+1", -5]])).toBe("\uFEFFa,b\r\n'=1+1,-5\r\n");
});
