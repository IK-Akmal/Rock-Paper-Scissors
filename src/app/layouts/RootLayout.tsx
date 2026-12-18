import { Outlet } from "react-router";

import { AppHeader } from "@/widgets/app-header";

import { PageContainer } from "@/shared/ui/PageContainer";

import { MoveProvider } from "../model/MoveProvider";

export function RootLayout() {
  return (
    <PageContainer>
      <AppHeader />
      <main>
        <MoveProvider>
          <Outlet />
        </MoveProvider>
      </main>
    </PageContainer>
  );
}
