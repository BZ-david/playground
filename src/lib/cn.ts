/**
 * Combine classNames safely, filtering falsy values.
 * Use this to merge base Tailwind classes with conditional/override classes.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes
    .filter((cls): cls is string => Boolean(cls) && typeof cls === "string")
    .join(" ");
}
