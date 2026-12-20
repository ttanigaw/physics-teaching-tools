// Common JSON bank I/O, shared by the small skill-specific list generators.
import {readFileSync, writeFileSync} from "node:fs";
export function readBank(skill) {
  const bank = JSON.parse(readFileSync(`problems/${skill.toLowerCase()}_bank.json`, "utf8"));
  if (!Array.isArray(bank.problems)) throw Error("Missing problem list: " + skill);
  const ids = new Set();
  for (const p of bank.problems) {
    if (typeof p.id !== "string" || !p.id.startsWith(skill.toUpperCase()+"-") || ids.has(p.id))
      throw Error("Invalid or duplicate ID: " + p.id);
    ids.add(p.id);
  }
  return bank;
}
export function writeList(path, markdown) {
  writeFileSync(path, markdown, "utf8");
}
