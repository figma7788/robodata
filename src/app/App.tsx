import { createMemoryRouter, RouterProvider } from "react-router";
import Layout from "./components/Layout";
import RoboDataLanding from "./components/RoboDataLanding";
import ExplorerPage from "./components/ExplorerPage";
import DashboardPage from "./components/DashboardPage";

const initialPath = window.location.pathname || "/";

const router = createMemoryRouter(
  [
    {
      path: "/",
      Component: Layout,
      children: [
        { index: true, Component: RoboDataLanding },
        { path: "explorer", Component: ExplorerPage },
        { path: "dashboard", Component: DashboardPage },
      ],
    },
  ],
  {
    initialEntries: [initialPath],
  }
);

export default function App() {
  return (
    <div className="size-full overflow-auto">
      <RouterProvider router={router} />
    </div>
  );
}
