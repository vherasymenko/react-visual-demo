import React from "react";
import { render, cleanup } from "@testing-library/react";
import PostsPage from "../PostsPage";
import posts from "../../visual-states/posts.json"; // smaller dataset

describe("Jest stress tests (lightweight)", () => {
  afterEach(() => cleanup());

  test("Render 20 PostsPage components sequentially", () => {
    const start = performance.now();

    for (let i = 0; i < 20; i++) {
      render(<PostsPage posts={posts} />);
      cleanup();
    }

    const duration = performance.now() - start;
    console.log(`⏱ Rendered 20 components in ${duration.toFixed(2)}ms`);

    expect(duration).toBeLessThan(2000); // 2s SLA
  });
});
