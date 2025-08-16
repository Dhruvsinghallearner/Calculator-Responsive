import { useEffect, useState } from "react";
import "./App.css";
import ButtonContainer from "./components/allButtons";
import Display from "./components/display";

function App() {
  const [currentValue, setCurrentValue] = useState("");

  const operators = ["+", "-", "*", "/"];
  const handleOnClick = (buttonText) => {
    if (buttonText === "c") {
      setCurrentValue("");
    } else if (buttonText === "=") {
      try {
        const lastVal = eval(currentValue);
        setCurrentValue(lastVal.toString());
      } catch {
        setCurrentValue("Error");
      }
    } else {
      if (
        operators.includes(buttonText) &&
        operators.includes(currentValue.slice(-1))
      ) {
        setCurrentValue(currentValue.slice(0, -1) + buttonText);
      } else {
        setCurrentValue(currentValue + buttonText);
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key;

      if (!isNaN(key) || operators.includes(key) || key === ".") {
        setCurrentValue((prev) => prev + key);
      } else if (key === "Enter") {
        try {
          setCurrentValue((prev) => eval(prev).toString());
        } catch {
          setCurrentValue("Error");
        }
      } else if (key === "Backspace") {
        setCurrentValue((prev) => prev.slice(0, -1));
      } else if (key.toLowerCase() === "c") {
        setCurrentValue("");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <div className="place-items-center md:my-10 my-10">
        <div>
          <h1 className="md:text-8xl text-5xl md:mb-10 mb-10 font-serif ">
            CALCU<span className="text-red-600">LATOR</span>
          </h1>
        </div>
        <div className="border-0 border-red-500 w-80 md:w-110 bg-black rounded-md">
          <div>
            <Display calval={currentValue} />
          </div>

          <div className="border-0 border-white">
            <ButtonContainer handleOnClick={handleOnClick} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
