import test from "node:test";
import assert from "node:assert/strict";
import { LESSONS } from "../lessons.ts";
import { LESSON_ENHANCEMENTS, resolveCodeView } from "../codeSnippets.ts";
import { STRIVER_SHEET, STRIVER_STEPS } from "../striverSheet.ts";

test("Every lesson has C++, Java, and Python code covering every snapshot line number", () => {
  const langs = ["cpp", "java", "python"] as const;

  for (const lesson of LESSONS) {
    const enhancement = LESSON_ENHANCEMENTS[lesson.id];
    assert.ok(enhancement, `Missing multi-language code for ${lesson.id}`);

    const built = lesson.buildTraceFromRaw(lesson.defaultRawInput);
    assert.ok(built.ok, `Default input failed for ${lesson.id}`);

    for (const lang of langs) {
      const codeLines = enhancement.code.lines[lang];
      assert.ok(codeLines.length >= 5, `${lesson.id} (${lang}) snippet unexpectedly short`);

      for (const snap of built.trace.snapshots) {
        const resolved = resolveCodeView(lesson.id, lang, snap.codeLine, lesson.codeLines);
        assert.ok(
          resolved.activeLine >= 1 && resolved.activeLine <= resolved.lines.length,
          `${lesson.id} (${lang}) step ${snap.stepIndex}: line ${resolved.activeLine} out of range 1..${resolved.lines.length}`
        );
      }
    }
  }
});

test("Striver A2Z sheet index has 18 steps, zero duplicate IDs, and honest lesson mapping", () => {
  assert.equal(STRIVER_STEPS.length, 18);
  const seen = new Set<string>();
  const lessonIds = new Set(LESSONS.map((l) => l.id));

  for (const row of STRIVER_SHEET) {
    assert.ok(!seen.has(row.id), `Duplicate sheet ID: ${row.id}`);
    seen.add(row.id);
    if (row.lessonId) {
      assert.ok(lessonIds.has(row.lessonId), `Broken lesson link: ${row.lessonId}`);
      assert.equal(row.status, "tested");
    } else {
      assert.equal(row.status, "not started");
    }
  }
});
