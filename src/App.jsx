import Answer from "./Answer";
import GameFinalBox from "./GameFinalBox";
import Header from "./Header";
import Keyboard from "./Keyboard";
import Language from "./Language";
import { useState } from "react";
import NewGame from "./NewGame";
function App() {
  const [currentWord, setCurrentWord] = useState("react");

  return (
    <div className="container">
      <Header />
      <GameFinalBox />
      <Language />
      <Answer answerWord={currentWord} />
      <Keyboard />
      <NewGame />
    </div>
  );
}

export default App;
