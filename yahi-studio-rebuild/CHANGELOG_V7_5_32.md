v7.5.32

- Made section navigation scrolling immediately interruptible by mouse-wheel input.
- Any wheel movement now cancels the active animation and applies the user's wheel delta immediately in the attempted direction.
- Added a dedicated active-state flag so interruption works even between animation frames.
- Also cancels on touch movement, pointer/mouse press, and keyboard scrolling controls.
