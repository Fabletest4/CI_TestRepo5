/**
 * @deprecated DeprecatedButton is deprecated and SHOULD NOT be used.
 * Use NewAccessibleButton instead.
 *
 * This wrapper is kept only for backwards compatibility. It delegates to
 * NewAccessibleButton and emits a deprecation warning at call-time.
 */
const { NewAccessibleButton } = require("./NewAccessibleButton");

/**
 * @deprecated Use {@link NewAccessibleButton} instead.
 */
function DeprecatedButton(props) {
  console.warn(
    "DeprecatedButton is deprecated and will be removed in a future version. " +
      "Use NewAccessibleButton instead."
  );
  return NewAccessibleButton(props);
}

module.exports = { DeprecatedButton };
