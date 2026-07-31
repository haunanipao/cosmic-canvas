import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { HomePage } from "../sections/HomePage";
import { DemoPage } from "../sections/DemoPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "demo", Component: DemoPage },
    ],
  },
]);
