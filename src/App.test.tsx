import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App.tsx";

test("counts the clicks", () => {
  render(<App />);
  const button = screen.getByRole("button", { name: /Count is/ });
  fireEvent.click(button);
  expect(button.textContent).toBe("Count is 1");
});

test("AC1 resets the count to 0 when Reset is pressed", () => {
  render(<App />);
  const count = screen.getByRole("button", { name: /Count is/ });
  fireEvent.click(count);
  fireEvent.click(count);
  fireEvent.click(count);
  expect(count.textContent).toBe("Count is 3");
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(count.textContent).toBe("Count is 0");
});

test("AC2 disables Reset when the count is 0", () => {
  render(<App />);
  const reset = screen.getByRole("button", { name: "Reset" });
  expect(reset.matches(":disabled")).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: /Count is/ }));
  expect(reset.matches(":disabled")).toBe(false);
});
