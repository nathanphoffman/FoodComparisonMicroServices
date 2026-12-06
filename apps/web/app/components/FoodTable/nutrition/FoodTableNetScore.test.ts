import { describe, expect, it } from "vitest";
import { DEFAULT_NUTRITION_WEIGHTS } from "../scoring/FoodTableDefaults";
import { netNutritionScore } from "./FoodTableNetScore";

const WEIGHTS = { ...DEFAULT_NUTRITION_WEIGHTS, micronutrients: 1, sodium: 1 };
const DAILY_CALORIES = 2000;
const SALT_MG = 1000;
const VITAMIN_C_DAILY_VALUE_MG = 90;

describe("netNutritionScore", () => {
  it("has no net score without supplements or a calorie total", () => {
    expect(
      netNutritionScore(
        5,
        { calories: DAILY_CALORIES, sex: null, age: null, weightLb: null },
        WEIGHTS,
      ),
    ).toBeNull();

    expect(
      netNutritionScore(
        5,
        {
          calories: null,
          sex: null,
          age: null,
          weightLb: null,
          supplements: { sodium: SALT_MG },
        },
        WEIGHTS,
      ),
    ).toBeNull();
  });

  it("takes points off for added salt, per 100 calories of the day", () => {
    const diet = {
      calories: DAILY_CALORIES,
      sex: null,
      age: null,
      weightLb: null,
      supplements: { sodium: SALT_MG },
    };

    // 1000 mg salt at 1 point per 100 mg = 10 points, spread over 20 hundred-calories = 0.5
    expect(netNutritionScore(5, diet, WEIGHTS)).toBeCloseTo(4.5);
  });

  it("adds points for a vitamin at its daily value", () => {
    const diet = {
      calories: DAILY_CALORIES,
      sex: null,
      age: null,
      weightLb: null,
      supplements: { vitamin_c: VITAMIN_C_DAILY_VALUE_MG },
    };

    expect(netNutritionScore(5, diet, WEIGHTS)).toBeCloseTo(
      5 + 100 / DAILY_CALORIES,
    );
  });
});
