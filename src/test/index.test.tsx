import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Home from "@/pages/Home";
import Post from "@/pages/Post";
import { Route, Routes } from "react-router-dom";
import { posts } from "@/content";

const at = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/writing/:slug" element={<Post />} />
      </Routes>
    </MemoryRouter>,
  );

describe("site", () => {
  it("leads with the name and the about section", () => {
    at("/");
    expect(screen.getByRole("heading", { name: "Priyansh Joshi" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Samora AI (YC W26)" })).toHaveAttribute("href", "https://www.samora.ai/");
    expect(screen.getByText("I want to do hard things.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Type at 173 WPM" })).toHaveAttribute("href", "https://monkeytype.com/profile/PriyanshX");
  });

  it("links every post to its own page", () => {
    at("/");
    for (const p of posts) expect(screen.getByRole("link", { name: p.title })).toHaveAttribute("href", `/writing/${p.slug}`);
  });

  it("renders a post", () => {
    at("/writing/the-chinese-farmer");
    expect(screen.getByRole("heading", { name: "The Chinese Farmer" })).toBeInTheDocument();
    expect(screen.getAllByText(/maybe yes, maybe no/).length).toBeGreaterThan(0);
  });
});

describe("navigation", () => {
  it("opens a post from the home page by clicking", async () => {
    const { default: App } = await import("@/App");
    const { fireEvent } = await import("@testing-library/react");
    window.history.pushState({}, "", "/");
    render(<App />);
    fireEvent.click(screen.getByRole("link", { name: "The Chinese Farmer" }));
    expect(await screen.findByRole("heading", { name: "The Chinese Farmer" })).toBeInTheDocument();
    expect(screen.getAllByText(/maybe yes, maybe no/).length).toBeGreaterThan(0);
  });
});
