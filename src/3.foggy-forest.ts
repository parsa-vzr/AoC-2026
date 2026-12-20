type Position = { x: number; y: number };

const grid = (await Bun.file("input.txt").text())
  .trim()
  .split("\n")
  .map((row) => row.split(""));

const height = grid.length;
const width = grid[0]!.length;

const trees: Position[] = grid.flatMap((row, y) =>
  row.flatMap((cell, x) => (cell === "#" ? [{ x, y }] : [])),
);

const countGridSquares = ({ x, y }: Position) =>
  Array.from(
    { length: Math.min(width - x, height - y) - 1 },
    (_, i) => i + 1,
  ).filter(
    (pos) =>
      grid[y]![x + pos] === "#" &&
      grid[y + pos]![x] === "#" &&
      grid[y + pos]![x + pos] === "#",
  ).length;

const answer1 = trees.reduce(
  (total, tree) => total + countGridSquares(tree),
  0,
);

console.log(answer1);

const treeSet = new Set(trees.map(({ x, y }) => `${x},${y}`));

const hasTree = (x: number, y: number) => treeSet.has(`${x},${y}`);

const answer2 =
  trees.reduce(
    (total, treePosition, index) =>
      total +
      trees.slice(index + 1).filter((b) => {
        const dx = b.x - treePosition.x;
        const dy = b.y - treePosition.y;

        const cX = (treePosition.x + b.x - dy) / 2;
        const cY = (treePosition.y + b.y + dx) / 2;

        const dX = (treePosition.x + b.x + dy) / 2;
        const dY = (treePosition.y + b.y - dx) / 2;

        return (
          Number.isInteger(cX) &&
          Number.isInteger(cY) &&
          hasTree(cX, cY) &&
          hasTree(dX, dY)
        );
      }).length,
    0,
  ) / 2;

console.log(answer2);
