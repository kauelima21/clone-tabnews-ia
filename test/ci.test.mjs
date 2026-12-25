import { expect, test, vi } from "vitest";

const unusedVariable = true;

vi.mock("pg");

test("requires at least one executed assertion", () => {
  [].forEach((value) => {
    expect(value).toBeDefined();
  });
});
