import Header from "./components/Header.jsx"
import Score from "./components/Score.jsx"
import { HTML_RESULTS } from "./data.js"
import { JAVA_RESULTS } from "./data.js";
import { PYTHON_RESULTS } from "./data.js";
import { ENGLISH_RESULTS } from "./data.js";


function App() {
  return (
    <>
      <Header batch="Exam"/>
      <main className="scores-container">
        <Score courseName="HTML" courseResults={HTML_RESULTS} />
        <Score courseName="JAVA" courseResults={JAVA_RESULTS} />
        <Score courseName="PYTHON" courseResults={PYTHON_RESULTS} />
        <Score courseName="ENGLISH" courseResults={ENGLISH_RESULTS} />

      </main>
    </>
  );
}

export default App;
