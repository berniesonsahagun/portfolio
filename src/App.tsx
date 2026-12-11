import { MainMenu } from "@/components/MainMenu/MainMenu";
import { Stage } from "@/components/Stage/Stage";
import type { ViewId } from "@/content";

/** Placeholder until the floating window (#9) and ?view= URL (#10) land. */
function openView(view: ViewId) {
  console.info(`[menu] open ${view}`);
}

function App() {
  return (
    <Stage>
      <MainMenu onSelect={openView} />
    </Stage>
  );
}

export default App;
