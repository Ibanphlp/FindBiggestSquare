import fs from 'fs/promises'; 
import {lineToArray, arrayToStr, generateMap} from './prepareMap'
import {findSquare, mapParser, findTopLeft, xTheSquare} from './mapParser'
import {isValidMap, readOnlyBoard} from './mapChecker'
import { displayBonus } from "../bonus/bonus";

// Read a file and return its content in pure str
export async function readFile(file: string): Promise<string> {
  try {
    const rawData = await fs.readFile(file, 'utf-8');
    return rawData;
  } catch (error) {
    console.error("Error reading file:", error);
    throw error;
  }
}

// Start all the functions
async function main() {
  // CASE: if the 2nd agrument is a number, generate the map
  if (/^\d+$/.test(process.argv[2] ?? "")) {
    const nbLines: number = Number(process.argv[2]);
    const pattern: string | undefined = process.argv[3];

    if (process.argv.length !== 4 || !pattern || !/^[.o]+$/.test(pattern) || nbLines === 0) {
        process.exit(84);
    }

    let generatedMap: string;
    try {
        generatedMap = generateMap(pattern, nbLines).replace(/\n$/, "");
    } catch {
        process.exit(84);
    }

    const map = lineToArray(generatedMap);
    const biggestSquare = findSquare(mapParser(map));
    const topLeft = findTopLeft(biggestSquare);
    const goodMap = xTheSquare(map, topLeft, biggestSquare[0]);
    //console.log(arrayToStr(goodMap));
    displayBonus(goodMap);

  } else {
    const file: string | undefined = process.argv[2];

    if (file === undefined) {
        process.exit(84);
    }

    let rawData: string;
    try {
        rawData = await readFile(file);
    } catch {
        process.exit(84);
    }

    const strMap: string = rawData.replace(/\r?\n$/, ""); 

    if (isValidMap(strMap) !== 0) {
        process.exit(84);
    }

    const map = lineToArray(readOnlyBoard(strMap));
    const biggestSquare = findSquare(mapParser(map));
    const topLeft = findTopLeft(biggestSquare);
    const goodMap = xTheSquare(map, topLeft, biggestSquare[0]);
    //console.log(arrayToStr(goodMap));
    displayBonus(goodMap);
  }
}
main();