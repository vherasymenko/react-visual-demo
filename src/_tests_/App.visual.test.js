import { render } from "@testing-library/react";
import App from "../App";

test("App renders posts correctly (visual snapshot)", () => {
  const { asFragment } = render(<App />);
  expect(asFragment()).toMatchSnapshot();
});
