import React from "react";
import { render, cleanup } from "@testing-library/react";
import PostsPage from "../PostsPage";
import posts from "../../visual-states/posts.json";

describe("Parallel stress tests (lightweight)", () => {
  afterEach(() => cleanup());

  test("Render 10 components in parallel", async () => {
    const start = performance.now();

    await Promise.all(
      Array.from({ length: 10 }).map(() => {
        render(<PostsPage posts={posts} />);
        cleanup();
      })
    );

    const duration = performance.now() - start;
    console.log(`⚡️ Rendered 10 components in ${duration.toFixed(2)}ms`);

    expect(duration).toBeLessThan(1000); // 1s SLA
  });
});
