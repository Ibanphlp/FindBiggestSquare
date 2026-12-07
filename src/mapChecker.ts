// Return the number of lines in the str passed in parameter
function countLinesInString(strMap: string) {
    return strMap.split('\n').length;
}

// Return only the board part of the map (all lines excluding the 1st one)
export function readOnlyBoard(strMap: string) {
    const [, ...rest] = strMap.split('\n');
    const remainingText = rest.join('\n');
    return remainingText;
}

// Check if the map str only conatins 'o' or '.'
function hasOnlySpecificChars(input: string, allowedChars: string[]): boolean {
    const allowedSet = new Set(allowedChars);
    return [...input].every(char => allowedSet.has(char));
}

// Check that every line of the board only contains allowed characters
function boardHasOnlySpecificChars(onlyBoard: string, allowedChars: string[]): boolean {
    const lines: string[] = onlyBoard.split(/\r?\n/);
    return lines.every(line => hasOnlySpecificChars(line, allowedChars));
}

// Check if every lines have the same length
function checkLinesLength(onlyBoard: string) {
    const lineLengths: number[] = onlyBoard.split(/\r?\n/).map(line => line.length);
    return lineLengths.every(val => val === lineLengths[0]); // Check if every line lenghts are equal
}

// Check if the map file contains at least 1 line
function isNotEmpty(strMap: string) {
    return strMap.split(/\r?\n/).length > 1;
}

// Check if every lines ends with \n
function checkEveryLineEnding(strMap: string) {
  const hasWindowsEndings = /\r\n/.test(strMap);
  
  return hasWindowsEndings === false;
}

// Check if the first line is a number
function isValidFirstLine(line: string): boolean {
    return /^\d+$/.test(line);
}

// Verify if the map passed in parameter is valid or not (0/84)
export function isValidMap(strMap: string): number {
    const onlyBoard: string = readOnlyBoard(strMap);
    const firstLineText: string = strMap.split(/\r?\n/, 1)[0];

    if (isValidFirstLine(firstLineText) === false) {
        return 84;
    }

    const firstLine: number = Number(firstLineText);

    if ((firstLine == countLinesInString(strMap) - 1) &&
     (boardHasOnlySpecificChars(onlyBoard, [".", "o"])) &&
     (checkLinesLength(onlyBoard)) &&
     (isNotEmpty(strMap)) &&
     (checkEveryLineEnding(strMap))) {

        return 0;
    }
    return 84;
}