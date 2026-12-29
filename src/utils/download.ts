export function downloadFile(filename: string, content: string, type: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  // Safari may still be reading the file when click() returns.
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
