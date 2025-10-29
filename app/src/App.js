/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 29/10/2025 - 19:47:16
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 29/10/2025
 * - Author          : DHANUSH
 * - Modification    :
 **/
import "./App.css";
import { useState, useEffect, useRef } from "react";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const toggleWatch = () => {
    if (isRunning) {
      clearInterval(intervalRef.current);
      setIsRunning(false);
    } else {
      setIsRunning(true);
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setSeconds(0);
    setIsRunning(false);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formattedTime = `${minutes}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;

  return (
    <div className="App" style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Stopwatch</h1>
      <h2>
        Time: <span>{formattedTime}</span>
      </h2>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={toggleWatch}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            cursor: "pointer",
          }}
        >
          {isRunning ? "Stop" : "Start"}
        </button>
        <button
          onClick={reset}
          style={{ padding: "8px 16px", cursor: "pointer" }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
