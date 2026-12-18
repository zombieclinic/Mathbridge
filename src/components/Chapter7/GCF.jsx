import { ComputeEngine } from "@cortex-js/compute-engine";
import { useState } from "react";
import { MathDisplay } from "../MathDisplay.jsx";
import { MathInput } from "../MathInput.jsx";

const ce = new ComputeEngine();
const letters = "abcdfghjklmnopqrstuvwxyzABCDFGHJKLMNOPQRSTUVWXYZ"; //no e or i to advoid conflics with compute-engine
for (const letter of letters) {
  ce.declare(letter, "real");
}



export function GCF() {
  const [question, setQuestion] = useState("24x^4+36x^2");
  const [answer, setAnswer] = useState("12x^2(2x^2+3)");
  const [correctAnswer, setCorrectAnswer] = useState("12x^2(2x^2+3)");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const [hints, setHints] = useState([
    "Find the greatest common factor of 24 and 36.",
    "Find the smallest exponent between 4 and 2.",
    <div>
      Divide both terms by the GCF, which is <MathDisplay formula="12x^2" />.
      <MathDisplay
        formula={String.raw`12x^2\left(\frac{24x^4}{12x^2}+\frac{36x^2}{12x^2}\right)`}
        displayMode={true}
      />
    </div>,
  ]);

  const [hintLevel, setHintLevel] = useState(3);
  const [showSolution, setShowSolution] = useState(false);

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

    
    const letter = letters[Math.floor(Math.random() * letters.length)]; //first takes a random num between 0 and 1 * by letters .length and rounds down

    let numb1;
    let numb2;

    do {
      numb1 = Math.floor(Math.random() * 100) + 1; //random num between 0 1 * 100 rounds down +1
      numb2 = Math.floor(Math.random() * 100) + 1; //random num between 0 1 * 100 rounds down +1
    } while ((findGCF(numb1, numb2) === 1) !== isGcfOne);

    const exp1 = Math.floor(Math.random() * 5) + 1;
    let exp2;

    do {
      exp2 = Math.floor(Math.random() * 5) + 1;
    } while (exp1 === exp2);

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
    const hintFormula = String.raw`
  ${gcf}\left(
    \frac{${formatTerm(numb1, letter, exp1)}}{${gcf}}
    ${operator}
    \frac{${formatTerm(numb2, letter, exp2)}}{${gcf}}
  \right)`;
    setHints([
      `Find the greatest common factor of ${numb1} and ${numb2}.`,
      `Find the smallest exponent between ${exp1} and ${exp2}.`,
      <div>
        Divide both terms by the GCF, which is <MathDisplay formula={gcf} />.
        <MathDisplay formula={hintFormula} displayMode={true} />
      </div>,
    ]);

    setHintLevel(0);

    const problem = `${formatTerm(numb1, letter, exp1)} ${operator} ${formatTerm(numb2, letter, exp2)}`;

    setQuestion(problem);
    setAnswer("");
    setFeedback("");
    setShowSolution(false);
  }

  function checkAnswer() {
    if (answer.trim() === "") {
      setFeedback("Please enter an answer before submitting.");
      setFeedbackType("info");
      return;
    }

    const student = ce.parse(answer); //converts a mathematical string into a object
    console.log("Student Answer:", JSON.stringify(answer));
    console.log("Expected Answer:", JSON.stringify(correctAnswer));
    console.log("MathJSON:", JSON.stringify(student.json));
    console.log("Valid:", student.isValid);
    console.log("Expected Valid:", ce.parse(correctAnswer).isValid);
    if (!student.isValid) {
      setFeedback("Please check your mathematical expression.");
      setFeedbackType("info");
      return;
    }

    const letter = question.match(/[a-zA-Z]/)[0];
    const wrongCase =
      letter === letter.toLowerCase()
        ? letter.toUpperCase()
        : letter.toLowerCase();
    if (student.symbols.includes(wrongCase)) {
      setFeedback(`Check your variable. Use ${letter}, not ${wrongCase}.`);
      setFeedbackType("info");
      return;
    }

    const expected = ce.parse(correctAnswer);
    const expandedStudent = ce.box(["Expand", student.json]).evaluate();
    const expandedExpected = ce.box(["Expand", expected.json]).evaluate();

    if (student.isSame(expected)) {
      setFeedback("Correct!");
      setFeedbackType("success");
    } else if (expandedStudent.isSame(expandedExpected)) {
      setFeedback("Almost there! Try factoring further.");
      setFeedbackType("warning");
    } else {
      setFeedback("Incorrect! Try again.");
      setFeedbackType("danger");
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
        <MathDisplay formula={question} displayMode={true} />
        <form
          onSubmit={(event) => {
            event.preventDefault();
            checkAnswer();
          }}
        >
          <div className="mb-3">
            <label htmlFor="answerInput" className="form-label">
              Your Answer
            </label>

            <MathInput value={answer} onChange={setAnswer} />
          </div>
          {feedback && (
            <div className={`alert alert-${feedbackType}`} role="alert">
              {feedback}
            </div>
          )}
          {hints.slice(0, hintLevel).map((hint, index) => (
            <div key={index}>
              Hint {index + 1}: {hint}
            </div>
          ))}
          {showSolution && (
            <div>
              <strong>Correct Answer:</strong>
              <MathDisplay formula={correctAnswer} displayMode={true} />
            </div>
          )}
          <div
            className="d-flex flex-wrap gap-2"
            role="group"
            aria-label="Practice controls"
          >
            <button type="submit" className="btn btn-primary">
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
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowSolution(true)}
            >
              Show Answer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
