const timers = new WeakMap<Element, number>();

document.addEventListener("click", async (event) => {
  const target = event.target as HTMLElement | null;
  const button = target?.closest<HTMLButtonElement>("[data-copy]");
  const label = button?.querySelector("[data-copy-label]");
  if (!button || !label) return;

  try {
    await navigator.clipboard.writeText(button.dataset.copy ?? "");
    label.textContent = "copied";
  } catch {
    label.textContent = "select it";
  }
  window.clearTimeout(timers.get(label));
  timers.set(
    label,
    window.setTimeout(() => (label.textContent = "copy"), 2000),
  );
});

export {};
