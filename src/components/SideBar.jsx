export function SideBar() {
  return (
    <div className="accordion" id="accordionExample">
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseOne"
            aria-expanded="false"
            aria-controls="collapseOne"
          >
            Chapter 7 — Factoring
          </button>
        </h2>
        <div
          id="collapseOne"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
          <div className="accordion-body">
            <div className="list-group">
              <a href="#" className="list-group-item list-group-item-action">
                Greatest Common Factor (GCF)
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                Factoring Out a Negative One
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                Factoring — Two Terms
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                Factoring — Three Terms (AC Method)
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                Factoring — Four Terms (Grouping)
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                Factoring Review
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseTwo"
            aria-expanded="false"
            aria-controls="collapseTwo"
          >
            Chapter 8 — Rational Expressions
          </button>
        </h2>
        <div
          id="collapseTwo"
          className="accordion-collapse collapse"
          data-bs-parent="#accordionExample"
        >
        <div className="accordion-body">
           <div className="list-group">
              <a href="#" className="list-group-item list-group-item-action">
                8.1 — Simplifying Rational Expressions
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                8.2 — Multiplying and Dividing
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                8.3 — Adding and Subtracting (Common Denominators)
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                8.4 — Adding and Subtracting (Unlike Denominators)
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                8.5 — Complex Fractions
              </a>
              <a href="#" className="list-group-item list-group-item-action">
                8.6 — Solving Rational Equations
              </a>
            </div>
            </div>
        </div>
      </div>
    </div>
  );
}
