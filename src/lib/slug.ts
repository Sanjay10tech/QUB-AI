/** "Web & Mobile Apps" -> "web-mobile-apps". Used for in-page anchor ids. */
export function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
