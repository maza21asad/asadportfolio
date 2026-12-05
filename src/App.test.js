import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

function renderAt(path) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  );
}

test("home page shows the owner's name", () => {
  renderAt("/");
  expect(screen.getAllByText(/Mohammed Asaduzzaman Asad/i).length).toBeGreaterThan(0);
});

test("home page shows the hero headline and every section link", () => {
  renderAt("/");
  expect(screen.getByRole("heading", { level: 1, name: /i make games/i })).toBeInTheDocument();
  ["Explore all projects", "See all activities", "Read the full story", "More about me"].forEach((name) => {
    expect(screen.getByRole("link", { name: new RegExp(name, "i") })).toBeInTheDocument();
  });
  expect(screen.getByText("15+")).toBeInTheDocument();
});

test("unknown pages show a not-found message", () => {
  renderAt("/does-not-exist");
  expect(screen.getByText(/page not found/i)).toBeInTheDocument();
});

test("the Activities dropdown lists the four sublinks", () => {
  renderAt("/");
  fireEvent.click(screen.getByRole("button", { name: /activities/i }));
  const nav = screen.getByRole("navigation", { name: "Main" });
  ["Events", "Running", "Certificates", "Photography"].forEach((name) => {
    expect(within(nav).getByRole("link", { name })).toBeInTheDocument();
  });
});

test("each activities page opens at its own address", () => {
  renderAt("/activities/running");
  expect(screen.getByRole("heading", { level: 1, name: /running/i })).toBeInTheDocument();
});

test("projects page filters by category", () => {
  renderAt("/projects");
  expect(screen.getByText("Food Recognition App")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Web" }));
  expect(screen.queryByText("Food Recognition App")).not.toBeInTheDocument();
  expect(screen.getByText("Asad Portfolio")).toBeInTheDocument();
});

test("contact page has the form and a disabled send button", () => {
  renderAt("/contact");
  expect(screen.getByLabelText(/your message/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /send message/i })).toBeDisabled();
});

test("about and every activities page open", () => {
  ["/about", "/activities", "/activities/events", "/activities/certificates", "/activities/photography"].forEach((path) => {
    const { unmount } = renderAt(path);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    unmount();
  });
});

test("each page sets its own tab title", () => {
  renderAt("/projects");
  expect(document.title).toMatch(/^Projects/);
});

test("the theme button switches between dark and light", () => {
  document.documentElement.setAttribute("data-theme", "dark");
  renderAt("/");
  fireEvent.click(screen.getByRole("button", { name: /switch to light theme/i }));
  expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  fireEvent.click(screen.getByRole("button", { name: /switch to dark theme/i }));
  expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
});
