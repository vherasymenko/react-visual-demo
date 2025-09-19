import React from "react";
import { render } from "@testing-library/react";
import PostsPage from "../PostsPage";

import posts from "../../visual-states/posts.json";
import empty from "../../visual-states/empty.json";
import longTitles from "../../visual-states/long-titles.json";
import manyItems from "../../visual-states/many-items.json";

const scenarios = {
  "posts.json": posts,
  "empty.json": empty,
  "long-titles.json": longTitles,
  "many-items.json": manyItems,
};

describe("React Profiler performance tests", () => {
  for (const [name, state] of Object.entries(scenarios)) {
    test(`renders ${name} under 2000ms`, () => {
      let renderTime = 0;

      const onRender = (id, phase, actualDuration) => {
        renderTime = actualDuration;
      };

      render(
        <React.Profiler id={name} onRender={onRender}>
          <PostsPage posts={state} />
        </React.Profiler>
      );

      console.log(`⏱ ${name} render took ${renderTime.toFixed(2)}ms`);
      expect(renderTime).toBeLessThan(2000); // SLA
    });
  }
});
