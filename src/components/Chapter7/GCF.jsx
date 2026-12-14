export function GCF() {
  return (
    <div>
      <h3>Find the greatest common factor of:</h3>
      <div>
        <div>{"question filler"}</div>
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
            />
          </div>
          
            <div className="d-flex flex-wrap gap-2" role="group" aria-label="Practice controls">
              <button type="button" className="btn btn-primary">
                Submit
              </button>
              <button type="button" className="btn btn-primary">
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
