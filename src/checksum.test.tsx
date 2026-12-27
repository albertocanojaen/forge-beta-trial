import { createHash } from "node:crypto";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import App from "./App";
import { CHECKSUM } from "./checksum";

const TEXT = "forge beta trial, second round";
const EXPECTED = createHash("sha256").update(TEXT, "utf8").digest("hex");

describe("checksum", () => {
  test("AC1 shows the SHA-256 checksum of the text on the page", () => {
    render(<App />);
    expect(EXPECTED).toMatch(/^[0-9a-f]{64}$/);
    expect(screen.getByText(EXPECTED)).toBeTruthy();
  });

  test("AC2 exports CHECKSUM equal to the node:crypto SHA-256 of the text", () => {
    expect(CHECKSUM).toMatch(/^[0-9a-f]{64}$/);
    expect(CHECKSUM).toBe(EXPECTED);
  });
});
