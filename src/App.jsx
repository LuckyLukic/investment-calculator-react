import Header from "./components/Header";
import UserInput from "./components/UserInput";
import Result from "./components/Results";
import { useState } from "react";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  const isDurationValid = userInput.duration >= 1;

  function handleUserInput(inputIdentifier, newValue) {
    setUserInput((initialInput) => {
      const newInput = { ...initialInput };
      newInput[inputIdentifier] = +newValue;
      return newInput;

      // return {...initialInput, [inputIdentifier]:newValue}  versione + compatta
    });
  }

  return (
    <>
      <Header></Header>
      <UserInput
        userInput={userInput}
        handleChange={handleUserInput}
      ></UserInput>
      {!isDurationValid && (
        <p className="center">Enter a valid number of Years</p>
      )}
      {isDurationValid && <Result input={userInput}></Result>}
    </>
  );
}

export default App;
