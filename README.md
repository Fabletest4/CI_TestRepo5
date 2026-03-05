# CI_TestRepo5

## Button Components

### NewAccessibleButton (preferred)

`NewAccessibleButton` is the accessible replacement for the deprecated
`DeprecatedButton`. It sets the correct ARIA attributes and supports keyboard
interaction out of the box.

```js
const { NewAccessibleButton } = require("./src/components/NewAccessibleButton");

const btn = NewAccessibleButton({
  label: "Submit",
  onClick: () => console.log("clicked"),
});
document.body.appendChild(btn);
```

### DeprecatedButton (deprecated – do not use)

`DeprecatedButton` **SHOULD NOT** be used. It exists only for backwards
compatibility and will be removed in a future version. Migrate all usages to
`NewAccessibleButton`.

```js
// ❌ Do not use
const { DeprecatedButton } = require("./src/components/DeprecatedButton");

// ✅ Use instead
const { NewAccessibleButton } = require("./src/components/NewAccessibleButton");
```