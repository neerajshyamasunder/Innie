/** Joins class names, skipping empty values. Keeps components dependency-free. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
