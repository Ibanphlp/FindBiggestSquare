const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const RESET = "\x1b[0m";

export function colorMap(map: string[][]): string {
    return map.map(line =>
        line.map(cell => {
            if (cell === "x") return `${GREEN}x${RESET}`;
            if (cell === "o") return `${RED}o${RESET}`;
            return cell;
        }).join("")
    ).join("\n");
}