import { useState } from "react";

export function GCF() {
  const [question, setQuestion] = useState("find the GCF of 24 and 36");
  const [answer, setAnswer] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("12");
  const [feedback, setFeedback] = useState("");
  const [hints, setHints] = useState([]);
  const [hintLevel, setHintLevel] = useState(0);

  //step one find GCF
  function findGCF(a, b) {
    // takes to random numbers
    while (b !== 0) {
      // checks if b = 0
      const remainder = a % b;
      a = b;
      b = remainder;
    }
    return a;
  }
  // helper to formate exponents to look pritty
  function formatTerm(number, letter, exponent) {
    if (exponent === 0) {
      return `${number}`;
    }

    const coefficient = number === 1 ? "" : number;
    const power = exponent === 1 ? "" : "^" + exponent;

    return `${coefficient}${letter}${power}`;
  }
  // This is the meat and potatos generates a math ?
  function generateQuestion() {
    const gcfOneChance = 20; // Generates the chance of the gcf being 1
    const isGcfOne = Math.random() * 100 < gcfOneChance; // takes the percent * by a random num between 0 and 1

    const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const letter = letters[Math.floor(Math.random() * letters.length)]; //first takes a random num between 0 and 1 * by letters .length and rounds down

    let numb1;
    let numb2;

    do {
      numb1 = Math.floor(Math.random() * 100) + 1; //random num between 0 1 * 100 rounds down +1
      numb2 = Math.floor(Math.random() * 100) + 1; //random num between 0 1 * 100 rounds down +1
    } while ((findGCF(numb1, numb2) === 1) !== isGcfOne);

    const exp1 = Math.floor(Math.random() * 5) + 1;
    const exp2 = Math.floor(Math.random() * 5) + 1;

    const operators = "+-";
    const operator = operators[Math.floor(Math.random() * operators.length)];

    const gcfNumber = findGCF(numb1, numb2);
    const gcfExponent = Math.min(exp1, exp2);

    const newNumb1 = numb1 / gcfNumber;
    const newNumb2 = numb2 / gcfNumber;
    const newExp1 = exp1 - gcfExponent;
    const newExp2 = exp2 - gcfExponent;

    const gcf = formatTerm(gcfNumber, letter, gcfExponent);
    const term1 = formatTerm(newNumb1, letter, newExp1);
    const term2 = formatTerm(newNumb2, letter, newExp2);

    setCorrectAnswer(`${gcf}(${term1}${operator}${term2})`);

    setHints([
  `Find the greatest common factor of ${numb1} and ${numb2}.`,
  `Find the smallest exponent between ${exp1} and ${exp2}.`,
  <span>
    Divide both terms by {gcfNumber === 1 ? "" : gcfNumber}
    {letter}
    <sup>{gcfExponent === 1 ? "" : gcfExponent}</sup>.
  </span>
]);

    setHintLevel(0);

    const problem = (
      <span>
        {numb1}
        {letter}
        <sup>{exp1 === 1 ? "" : exp1}</sup> {operator} {numb2}
        {letter}
        <sup>{exp2 === 1 ? "" : exp2}</sup>
      </span>
    );

    setQuestion(problem);
    setAnswer("");
    setFeedback("");
  }

  function checkAnswer() {
    if (answer == correctAnswer) {
      setFeedback("Correct!");
    } else {
      setFeedback("Incorrect! Try again.");
    }
  }

  function showHint() {
    if (hintLevel < hints.length) {
      setHintLevel(hintLevel + 1);
    }
  }

  return (
    <div>
      <h3>Find the greatest common factor of:</h3>
      <div>
        <div>{question}</div>
        <form>
          <div className="mb-3">
            <label htmlFor="answerInput" className="form-label">
              Your Answer
            </label>

            <input
              type="text"
              className="form-control"
              id="answerInput"
              placeholder="Enter your answer"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
            />
          </div>
          <div>{feedback}</div>
          {hints.slice(0, hintLevel).map((hint, index) => (
            <div key={index}>
              Hint {index + 1}: {hint}
            </div>
          ))}
          <div
            className="d-flex flex-wrap gap-2"
            role="group"
            aria-label="Practice controls"
          >
            <button
              type="button"
              className="btn btn-primary"
              onClick={checkAnswer}
            >
              Submit
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={generateQuestion}
            >
              New Problem
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={showHint}
              disabled={hintLevel >= hints.length}
            >
              Hint
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
