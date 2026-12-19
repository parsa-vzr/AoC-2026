type Color = "r" | "o" | "y" | "g" | "b" | "v";

const COLORS_COUNT = 6;

const colorPositions: Record<Color, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const priorityOrder: Color[] = ["r", "v", "b", "g", "y", "o"];

const input = (await Bun.file("input.txt").text()).split("") as Color[];

const getDistance = (from: Color, to: Color) =>
  (colorPositions[to] - colorPositions[from] + COLORS_COUNT) % COLORS_COUNT ||
  COLORS_COUNT;

const calculateDistance = (colors: Color[]) =>
  colors.reduce(
    ({ currentColor, totalDistance }, nextColor) => ({
      currentColor: nextColor,
      totalDistance: totalDistance + getDistance(currentColor, nextColor),
    }),
    { currentColor: "r" as Color, totalDistance: 0 },
  ).totalDistance;

const sortByPriority = (colors: Color[]) =>
  [...colors].sort(
    (a, b) => priorityOrder.indexOf(a) - priorityOrder.indexOf(b),
  );

const partOneAnswer = calculateDistance(input);

const partTwoAnswer = calculateDistance(sortByPriority(input));

console.log(partOneAnswer);
console.log(partTwoAnswer);
