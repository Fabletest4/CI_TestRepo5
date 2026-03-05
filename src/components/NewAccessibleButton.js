/**
 * NewAccessibleButton
 *
 * An accessible button component that should be used in place of the
 * deprecated DeprecatedButton. It includes proper ARIA attributes and
 * keyboard interaction support.
 *
 * @param {object} props
 * @param {string} props.label       - Visible button text
 * @param {string} [props.ariaLabel] - Optional accessible label override
 * @param {Function} [props.onClick] - Click handler
 * @param {boolean} [props.disabled] - Whether the button is disabled
 * @returns {HTMLButtonElement}
 */
function NewAccessibleButton({ label, ariaLabel, onClick, disabled = false }) {
  const button = document.createElement("button");

  button.textContent = label;
  // Only set aria-label when an explicit override is provided; otherwise the
  // button's visible text content already provides the accessible name.
  if (ariaLabel) {
    button.setAttribute("aria-label", ariaLabel);
  }
  button.disabled = disabled;
  button.type = "button";

  if (onClick) {
    // The event listener is released automatically when the button element is
    // removed from the DOM and garbage-collected. Callers are responsible for
    // removing the element when it is no longer needed.
    button.addEventListener("click", onClick);
  }

  return button;
}

module.exports = { NewAccessibleButton };
