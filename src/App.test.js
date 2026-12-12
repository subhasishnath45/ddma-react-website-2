import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the LuminaLearn brand name", () => {
  render(<App />);
  expect(screen.getAllByText(/LuminaLearn/i).length).toBeGreaterThan(0);
});
