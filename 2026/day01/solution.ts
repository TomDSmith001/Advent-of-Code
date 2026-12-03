import * as fs from "fs";
import * as path from "path";

const productIDs = fs
	.readFileSync(path.join(__dirname, "input.txt"), "utf-8")
	.split(/\r?\n/)
	.filter((line) => line.trim() !== "")
	.map(Number);

const counts = new Map<number, number>();

productIDs.forEach((id) => counts.set(id, (counts.get(id) ?? 0) + 1));

const byFrequency = [...counts].sort((a, b) => b[1] - a[1]);

const product = (values: [number, number][]) =>
	values.reduce((acc, [n]) => acc * n, 1);

const part1 = () => product(byFrequency.slice(0, 3));
const part2 = () => product(byFrequency.slice(-3));

console.log(part1());
console.log(part2());
