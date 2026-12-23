import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const data = readFileSync(
  new URL("../dist/content.js", import.meta.url),
  "utf8",
);
const { modules, cases, exam } = runInNewContext(
  data + "\n({modules,cases,exam})",
);
const parts = [
  ["Basislessen", modules.map((m) => m.q), 4],
  ["Scenario’s", cases.flatMap((c) => c.questions), 3],
  ["Kennistoets", exam, 4],
];
test("Les, scenario en toets hebben elk eigen vragen", () => {
  const questions = parts.flatMap(([, qs]) => qs.map((q) => q.q ?? q.text));
  assert.equal(questions.length, 56);
  assert.equal(new Set(questions).size, questions.length);
  assert.equal(cases.filter((c) => c.advanced).length, 4);
  assert.ok(cases.every((c) => c.discussion && c.questions.length === 4));
  assert.equal(exam.filter((q) => q.critical).length, 4);
  assert.ok(exam.every((q) => modules[q.module]));
});
for (const [name, questions, count] of parts) {
  test(name + " heeft vergelijkbare antwoordlengtes", (t) => {
    let longest = 0,
      shortest = 0;
    for (const q of questions) {
      const options = q.options ?? q.a,
        key = q.correct ?? q.c;
      const label = q.text ?? q.q;
      assert.equal(options.length, count, label);
      assert.equal(new Set(options).size, count, label);
      assert.ok(options[key] && q.why, label);
      const lengths = options.map((x) => x.trim().length);
      const lo = Math.min(...lengths),
        hi = Math.max(...lengths);
      assert.ok(hi <= lo * 1.2, label);
      if (lengths[key] === hi) longest++;
      if (lengths[key] === lo) shortest++;
    }
    t.diagnostic(
      name +
        ": langste " +
        longest +
        "/" +
        questions.length +
        ", kortste " +
        shortest +
        "/" +
        questions.length,
    );
    // Ties count against the guardrail. Allow a one-question margin per section.
    const ceiling = Math.ceil(questions.length / count) + 1;
    assert.ok(longest <= ceiling && shortest <= ceiling);
  });
}
