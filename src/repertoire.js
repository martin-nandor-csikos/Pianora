import scores from "./scores.json";
const meter = {
  4: "6/8",
  5: "3/4",
  6: "3/4",
  7: "2/4",
  8: "3/4",
  9: "4/4",
  10: "6/8",
  11: "2/4",
  13: "4/4",
  14: "6/8",
  15: "3/8",
  16: "3/4",
  17: "3/8",
  19: "2/4",
  20: "2/4",
  21: "3/4",
  23: "3/4",
  25: "3/4",
  28: "3/8",
  31: "9/8",
  34: "2/4",
  41: "2/4",
  43: "5/4",
};
export function time(n) {
  return meter[n] || "4/4";
}
export function length(n) {
  let [a, b] = time(n).split("/");
  return (a * 48) / b;
}
export const arrangements = [
  1, 2, 4, 17, 29, 32, 33, 35, 36, 37, 38, 39, 40, 42, 43, 44, 45, 46,
];
export default scores;
