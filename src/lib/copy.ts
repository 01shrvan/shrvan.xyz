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
  setTimeout(() => (label.textContent = "copy"), 2000);
});

export {};
