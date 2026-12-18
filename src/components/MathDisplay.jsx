import katex from "katex";
import "katex/dist/katex.min.css";

export function MathDisplay({ formula, displayMode = false }) {

  const html = katex.renderToString(formula, {
    displayMode: displayMode,
    throwOnError: false
  });

  const markup = { __html: html };

  return (
    <span  style={{ fontSize: "1.5em" }} dangerouslySetInnerHTML={markup} />
  );
}