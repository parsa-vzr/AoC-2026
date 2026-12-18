const input = (await Bun.file("input.txt").text()).trim().split(/\r?\n/);

const map = new Map<string, number>();

for (const id of input) {
  map.set(id, (map.get(id) ?? 0) + 1);
}

const sortedArr = Array.from(map).sort((a, b) => b[1] - a[1]);

const answer1 = sortedArr
  .slice(0, 3)
  .reduce((acc, [id]) => acc * Number(id), 1);

console.log(answer1);

const answer2 = sortedArr.slice(-3).reduce((acc, [id]) => acc * Number(id), 1);

console.log(answer2);
