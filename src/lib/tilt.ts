// Tilts a card a few degrees towards the pointer. Mouse only, and off for reduced motion.
export function tilt(node: HTMLElement) {
  if (
    !window.matchMedia("(pointer: fine)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  const max = 4; // degrees
  const move = (event: PointerEvent) => {
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
    node.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
  };
  const reset = () => {
    node.style.removeProperty("--rx");
    node.style.removeProperty("--ry");
  };

  node.addEventListener("pointermove", move);
  node.addEventListener("pointerleave", reset);

  return {
    destroy() {
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
    },
  };
}
