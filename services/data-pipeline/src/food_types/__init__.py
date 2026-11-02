"""
food_types — raw data interfaces for the pipeline.

Port of packages/data-pipeline/src/types.ts (originally lib/types.ts). Split by topic:
shared.py (building blocks), foods.py, sources.py and impacts.py. Import from here, not from the files.
"""

from .foods import (
    FOOD_TYPE_ANIMAL,
    FOOD_TYPE_PLANT,
    Animal,
    AnimalFeed,
    Composite,
    CompositeIngredient,
    Food,
    Plant,
)

from .impacts import Pesticide, PlantAnimalKill, PlantPesticide
from .shared import (
    AMINO_ACID_KEYS,
    MICRONUTRIENT_KEYS,
    NutritionValue,
    SourcedNumber,
    SourcedNutrition,
)

from .sources import Source

__all__ = [
    "AMINO_ACID_KEYS",
    "FOOD_TYPE_ANIMAL",
    "FOOD_TYPE_PLANT",
    "MICRONUTRIENT_KEYS",
    "Animal",
    "AnimalFeed",
    "Composite",
    "CompositeIngredient",
    "Food",
    "NutritionValue",
    "Pesticide",
    "Plant",
    "PlantAnimalKill",
    "PlantPesticide",
    "Source",
    "SourcedNumber",
    "SourcedNutrition",
]
