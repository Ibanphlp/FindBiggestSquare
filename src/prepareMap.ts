// Take a str seperated by \n and add all array lines to a big array
export function lineToArray(board: string) {
    let allTabs: string[][] = [];
    const lines: string[] = board.split(/\r?\n/);

    for (const line of lines) {
        allTabs.push(strToArray(line));
    }
    return allTabs;
}

// Put a string in a new tab and return it. Ex: "str" => ["s", "t", "r"]
function strToArray(strMapLine: string): string[] {
    return [...strMapLine];
}

// Transform a 2D array into a plain str
export function arrayToStr(allTabs: string[][]) {
    const textedArray = allTabs.map(row => row.join('')).join('\n');
    return textedArray;
}

// If the user wants a generated map
export function generateMap(pattern: string, lines: number): string {
    const rows: string[] = [];
    // Build the complete str (pattern repeated n times)
    const repeatedPattern: string = pattern.repeat(Math.ceil((lines + pattern.length) / pattern.length));
    let row: number = 0;

    while (row < lines) {
        const start: number = (row * lines) % pattern.length;
        rows.push(repeatedPattern.slice(start, start + lines));
        row += 1;
    }
    return rows.join('\n');
}