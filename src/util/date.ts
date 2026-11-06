export function renderDate(date: Date | string) {
  return new Date(date).toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
