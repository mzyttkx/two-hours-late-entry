import * as fs from "node:fs";
import * as path from "node:path";

// Two Hours Late, One Perfect Excuse: one text to the boss after
// oversleeping, under 25 words, gate cap 180. Believable but
// ridiculous; funniest, most relatable, most original wins.
//
// Drafting notes: a boss text has to do three things fast - confess,
// amuse, and offer restitution. "My alarm resigned" borrows office
// language the boss lives in, "my phone hid" is the small domestic
// betrayal everyone recognises, and staying late pays the debt
// before it is demanded. No traffic, no grandma, just a mutiny of
// household objects and a worker already moving.
const text =
  "Sorry, boss - my alarm resigned, my phone hid, and I woke two hours late. On my way; staying late tonight.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) throw new Error(`text is ${chars} characters, cap is 180`);
  if (line.includes("\n")) throw new Error("text must be one message");
  const words = line.split(" ").length;
  if (words >= 25) throw new Error(`text is ${words} words, must be under 25`);
  for (const need of ["boss", "alarm resigned", "two hours late", "staying late"]) {
    if (!line.includes(need)) throw new Error(`text lost: ${need}`);
  }
  if (!/^[ -~]+$/.test(line)) throw new Error("text must be plain ASCII");
}

validate(text);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), text + "\n", "utf8");
console.log(text);
console.log(`(${[...text].length} characters, ${text.split(" ").length} words)`);
