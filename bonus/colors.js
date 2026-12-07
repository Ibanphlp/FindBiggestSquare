"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.colorMap = colorMap;
const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const RESET = "\x1b[0m";
function colorMap(map) {
    return map.map(line => line.map(cell => {
        if (cell === "x")
            return `${GREEN}x${RESET}`;
        if (cell === "o")
            return `${RED}o${RESET}`;
        return cell;
    }).join("")).join("\n");
}
