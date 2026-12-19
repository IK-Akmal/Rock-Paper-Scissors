import { Outlet } from "react-router";

import { AppHeader } from "@/widgets/app-header";
import { GameAssistant } from "@/widgets/game-assistant";

import { PageContainer } from "@/shared/ui/PageContainer";

import { MoveProvider } from "../model/MoveProvider";

export function RootLayout() {
  return (
    <PageContainer>
      <AppHeader />
      <main>
        <MoveProvider>
          <Outlet />
          <GameAssistant />
        </MoveProvider>
      </main>
    </PageContainer>
  );
}
