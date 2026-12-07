import { describe, test, expect } from "vitest";
import { lineToArray, arrayToStr } from "../src/prepareMap";

describe("prepareMap", () => {
    test("should convert a string into an array", () => {
        expect(lineToArray("..")).toEqual([[".", "."]]);
    });

    test("should convert an array into a string", () => {
        expect(arrayToStr([[".", "."], [".", "o"]])).toEqual("..\n.o");
    });
});