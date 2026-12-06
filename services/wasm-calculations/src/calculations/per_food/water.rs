use crate::models::{FoodRow, SliderQuery, WaterDetail, FOOD_TYPE_ANIMAL};

// The water sliders are percentages of the green and grey water that counts.
const PERCENT: f64 = 100.0;

/// Water used per kg: blue water in full plus the green and grey shares the sliders allow; animals use their feed's water.
pub(super) fn effective_water(food: &FoodRow, query: &SliderQuery) -> (f64, WaterDetail) {
    let (green_water, blue_water, grey_water) = if food.food_type == FOOD_TYPE_ANIMAL {
        (food.feed_green_water_per_kg, food.feed_blue_water_per_kg, food.feed_grey_water_per_kg)
    } else {
        (food.green_water_per_kg, food.blue_water_per_kg, food.grey_water_per_kg)
    };

    let detail = WaterDetail { green: green_water, blue: blue_water, grey: grey_water };

    if let (Some(green), Some(blue)) = (green_water, blue_water) {
        let total = blue
            + (query.green_water / PERCENT) * green
            + (query.grey_water  / PERCENT) * grey_water.unwrap_or(0.0);

        return (total, detail);
    }

    let total = if food.food_type == FOOD_TYPE_ANIMAL {
        food.feed_water_per_kg.unwrap_or(0.0)
    } else {
        food.water_per_kg.unwrap_or(0.0)
    };

    (total, detail)
}
