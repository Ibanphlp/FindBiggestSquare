import { describe, test, expect } from "vitest";
import { isValidMap } from "../src/mapChecker";

describe("mapChecker", () => {
    test("should accept a valid map", () => {
        expect(isValidMap("2\n..\n.o")).toEqual(0);
    });

    test("should reject an invalid map", () => {
        expect(isValidMap("2\n..\n.a")).toEqual(84);
    });
});