import { describe, expect, test } from "vitest";
import { addDays, daysUntil, formatDate, formatDueIn, toIsoDate } from "./format";

describe("format", () => {
  test("formatDate", () => {
    expect(formatDate("2026-12-09")).toBe("9 décembre 2026");
  });

  test("daysUntil", () => {
    const today = new Date(2026, 10, 25);
    expect(daysUntil("2026-12-09", today)).toBe(14);
    expect(daysUntil("2026-11-20", today)).toBe(-5);
  });

  test("formatDueIn", () => {
    const today = new Date();
    expect(formatDueIn(toIsoDate(addDays(today, 1)))).toBe("demain");
    expect(formatDueIn(toIsoDate(addDays(today, 14)))).toBe("dans 14 jours");
    expect(formatDueIn(toIsoDate(addDays(today, -3)))).toBe("il y a 3 jours");
  });

  test("addDays ne modifie pas sa date", () => {
    const date = new Date(2026, 11, 1);
    const result = addDays(date, 21);
    expect(toIsoDate(result)).toBe("2026-12-22");
    expect(toIsoDate(date)).toBe("2026-12-01");
  });

  test("toIsoDate à 0 h 30", () => {
    expect(toIsoDate(new Date(2026, 0, 1, 0, 30))).toBe("2026-01-01");
  });
});
