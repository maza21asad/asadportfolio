import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("home page shows the owner's name", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getAllByText(/Mohammed Asaduzzaman Asad/i).length).toBeGreaterThan(0);
});

test("unknown pages show a not-found message", () => {
  render(
    <MemoryRouter initialEntries={["/does-not-exist"]}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/page not found/i)).toBeInTheDocument();
});
