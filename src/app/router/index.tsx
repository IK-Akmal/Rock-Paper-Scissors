import { createBrowserRouter, RouterProvider } from "react-router";

import { GamePage } from "@/pages/game";
import { SettingsPage } from "@/pages/settings";

import { Routes } from "@/shared/config";

import { RootLayout } from "../layouts/RootLayout";

const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      {
        index: true,
        path: Routes.Game,
        Component: GamePage,
      },
      {
        path: Routes.Settings,
        Component: SettingsPage,
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
