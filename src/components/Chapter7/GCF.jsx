import { useState } from "react";

export function GCF() {
  const [question, setQuestion] = useState("find the GCF of 24 and 36");
  const [answer, setAnswer] = useState("");

  function findGCF(a, b) {
    while (b !== 0) {
      const remainder = a % b;
      a = b;
      b = remainder;
    }
    return a;
  }

  function generateQuestion() {
    const gcfOneChance = 20;
    const isGcfOne = Math.random() * 100 < gcfOneChance;
    const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const letter = letters[Math.floor(Math.random() * letters.length)];
    let numb1;
    let numb2;

    do {
      numb1 = Math.floor(Math.random() * 100) + 1;
      numb2 = Math.floor(Math.random() * 100) + 1;
    } while ((findGCF(numb1, numb2) === 1) !== isGcfOne);
    const exp1 = Math.floor(Math.random() * 5) + 1;
    const exp2 = Math.floor(Math.random() * 5) + 1;
    const operators = "+-";
    const operator = operators[Math.floor(Math.random() * operators.length)];

    const problem = (
      <span>
        {numb1}
        {letter}
        <sup>{exp1}</sup> {operator} {numb2}
        {letter}
        <sup>{exp2}</sup>
      </span>
    );
    setQuestion(problem);
    setAnswer("");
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

          <div
            className="d-flex flex-wrap gap-2"
            role="group"
            aria-label="Practice controls"
          >
            <button type="button" className="btn btn-primary">
              Submit
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={generateQuestion}
            >
              New Problem
            </button>
            <button type="button" className="btn btn-primary">
              Hint
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
