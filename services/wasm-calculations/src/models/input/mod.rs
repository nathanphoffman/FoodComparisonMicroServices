mod amino_acids;

mod food_row;

mod land_types;

mod micronutrients;

mod nutrition_weights;

mod slider_query;

use serde::Deserialize;

pub use amino_acids::AminoAcids;
#[cfg(test)]
pub(crate) use amino_acids::meeting_requirements;
pub use food_row::{FoodRow, FOOD_TYPE_ANIMAL, FOOD_TYPE_PLANT};
pub use land_types::LandTypes;
pub use nutrition_weights::NutritionWeights;
pub use slider_query::{Basis, Diet, SliderQuery};

/// Single input object bundling all foods + slider state into one WASM call.
/// Keeps the JS/Rust boundary simple — one object in, one array out.
#[derive(Debug, Deserialize)]
pub struct ScoreInput {
    pub foods: Vec<FoodRow>,
    pub query: SliderQuery,
}
