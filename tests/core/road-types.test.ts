import { describe, expect, it } from "vitest";
import {
  Obstacle,
  TutorialElement,
  TurnDir,
  isObstacle,
  isTutorialElement,
  isTurnDir,
} from "#/core/road";

describe("road type guards", () => {
  it("accepts TurnDir values only", () => {
    expect(isTurnDir(TurnDir.Left)).toBe(true);
    expect(isTurnDir(TurnDir.Right)).toBe(true);
    expect(isTurnDir("left")).toBe(false);
    expect(isTurnDir("straight")).toBe(false);
    expect(isTurnDir(null)).toBe(false);
    expect(isTurnDir(0)).toBe(false);
  });

  it("accepts Obstacle values only", () => {
    expect(isObstacle(Obstacle.Gate)).toBe(true);
    expect(isObstacle(Obstacle.Hurdle)).toBe(true);
    expect(isObstacle("gate")).toBe(false);
    expect(isObstacle(TutorialElement.TutorialEnd)).toBe(false);
    expect(isObstacle(undefined)).toBe(false);
  });

  it("accepts TutorialElement values only", () => {
    expect(isTutorialElement(TutorialElement.TutorialEnd)).toBe(true);
    expect(isTutorialElement("TutorialEnd2")).toBe(false);
    expect(isTutorialElement(Obstacle.Gate)).toBe(false);
    expect(isTutorialElement(null)).toBe(false);
  });
});
