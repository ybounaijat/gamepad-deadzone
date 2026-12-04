<img src="https://controllertest.com/icon-512.png" alt="controllertest logo" width="96" height="96">

# gamepad-deadzone

A tiny, dependency-free JavaScript function that applies a deadzone to gamepad stick values. It supports two modes:

- `radial` (default): looks at the distance of the stick from the center, then keeps the direction. Best for movement and aiming.
- `axial`: applies the deadzone to each axis on its own. A small value on one axis is zeroed even when the other axis is large.

```js
const applyDeadzone = require("./gamepad-deadzone.js");

// values from the Gamepad API: navigator.getGamepads()[0].axes
const { x, y } = applyDeadzone(axes[0], axes[1], { inner: 0.1, outer: 1.0, mode: "radial" });
```

Options: `inner` (default 0.1) is the deadzone size, `outer` (default 1.0) is where the output reaches full value, `mode` is `"radial"` or `"axial"`.

## Tests

```
node test.js
```

The tests use simulated stick values only. This function has not been checked against a physical controller.

## More

- Article explaining the difference between radial and axial deadzones: https://dev.to/yassine_bounaijat_9399f90/radial-vs-axial-deadzones-in-javascript-a-small-tested-function-492h
- A free browser tool to see your own stick's resting values and deadzone: https://controllertest.com/tools/deadzone-visualizer/ (ControllerTest, by the same author)

## License

MIT
