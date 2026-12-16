import "mathlive";
import "mathlive/fonts.css";

export function MathInput({ value, onChange }) {
  return (
    <math-field
      className="form-control fs-3"
      aria-label="Your Answer"
      value={value}
      onInput={(event) => onChange(event.target.getValue("latex"))}
    />
  );
}