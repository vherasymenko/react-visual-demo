import React from "react";
import { render, cleanup } from "@testing-library/react";
import PostsPage from "../PostsPage";
import posts from "../../visual-states/posts.json";

describe("Memory leak detection (lightweight)", () => {
  const runGC = () => {
    if (global.gc) global.gc();
  };

  test("Heap should not grow significantly after repeated renders", () => {
    runGC();
    const before = process.memoryUsage().heapUsed / 1024 / 1024;

    for (let i = 0; i < 20; i++) {
      render(<PostsPage posts={posts} />);
      cleanup();
    }

    runGC();
    const after = process.memoryUsage().heapUsed / 1024 / 1024;

    console.log(`💾 Heap before: ${before.toFixed(2)} MB`);
    console.log(`💾 Heap after:  ${after.toFixed(2)} MB`);

    expect(after - before).toBeLessThan(10); // small growth allowed
  });
});
