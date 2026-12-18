import { GamePage } from "@/pages/game";

import { PageContainer } from "@/shared/ui/PageContainer";

import { MoveProvider } from "./model/MoveProvider";

function App() {
  return (
    <PageContainer>
      <MoveProvider>
        <GamePage />
      </MoveProvider>
    </PageContainer>
  );
}

export default App;
