// Reminder: [line, column]
export function mapParser(allTabs: string[][]): Uint16Array[] {
    let numberArray: Uint16Array[] = [];
    let line: number = 0;
    let column: number = 0;
 
    while (line < allTabs.length) { // Parcous les lignes
        numberArray.push(new Uint16Array(allTabs[line].length));
        while (column < allTabs[line].length) { // Parcours les colones 
            if (allTabs[line][column] == "o") { // Check if the pos finds an obstacle, so its 0 no matter what is the pos in the board    
                numberArray[line][column] = 0;
            } else if (line == 0 || column == 0) { // Check if the position is edges of the board
                numberArray[line][column] = 1;
            } else {
                // Find the minimum between the left elem, the top elem and the diag elem (to form a square)
                numberArray[line][column] = (Math.min(numberArray[line][column - 1], numberArray[line -1][column], numberArray[line - 1][column - 1])) + 1;
            }
            column += 1;
        }
        column = 0;
        line += 1;
    }    
    return numberArray;
}

// Find the biggest square in the number array
export function findSquare(numberArray: Uint16Array[]): number[] {
    let line: number = 0;
    let column: number = 0;
    let size: number = 0;
    let maxLine: number = 0;
    let maxColumn: number = 0;

    while (line < numberArray.length) { // Parcourt les lignes
        while (column < numberArray[line].length) { // Parcourt les colonnes
            // Si cette case donne un carré plus grand que le meilleur trouvé jusqu'ici
            if (numberArray[line][column] > size) {
                size = numberArray[line][column];
                maxLine = line;
                maxColumn = column;
            }
            column += 1;
        }
        column = 0;
        line += 1;
    }
    return [size, maxLine, maxColumn];
}

// Find the top left square coordinate
export function findTopLeft(biggestSquare: number[]) : number[] {
    let completeSquare: number[] = [];
    let size: number = biggestSquare[0];
    let maxLine: number = biggestSquare[1];
    let maxColumn: number = biggestSquare[2];

    let topLeftLine: number = maxLine - size + 1;
    let topLeftColumn: number = maxColumn - size + 1;

    completeSquare.push(topLeftLine, topLeftColumn)

    return completeSquare;
}

// Remplace the square by X
export function xTheSquare(allTabs: string[][], topLeft: number[], squareSize: number) {
    let line: number = topLeft[0];
    let column: number = topLeft[1];
    let i: number = 0;
    let j: number = 0;

    while (i < squareSize) {
        while (j < squareSize) { 
            allTabs[line][column] = 'x'
            column += 1;
            j += 1;
        }
        i += 1;
        j = 0;
        column = topLeft[1];
        line += 1;
    }
    return allTabs;
}