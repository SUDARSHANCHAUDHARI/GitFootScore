import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchProfile, ScoutError } from "@/lib/github";

afterEach(() => vi.restoreAllMocks());

describe("fetchProfile() login validation", () => {
  it.each(["..", ".", "a/b", "", "-lead", "x".repeat(40)])("rejects %j without calling GitHub", async (bad) => {
    const spy = vi.spyOn(globalThis, "fetch");
    await expect(fetchProfile(bad)).rejects.toMatchObject({ kind: "notfound" });
    await expect(fetchProfile(bad)).rejects.toBeInstanceOf(ScoutError);
    expect(spy).not.toHaveBeenCalled();
  });
});
