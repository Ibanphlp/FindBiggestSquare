import { describe, test, expect } from "vitest";
import { findSquare, findTopLeft } from "../src/mapParser";

describe("mapParser", () => {
    test("should find the biggest square", () => {
        const map = [
            new Uint16Array([1, 1]),
            new Uint16Array([1, 2])
        ];

        expect(findSquare(map)).toEqual([2, 1, 1]);
    });

    test("should find the top left position", () => {
        expect(findTopLeft([2, 1, 1])).toEqual([0, 0]);
    });
});