export interface Ingredient {
  name: string;
  amount: string;
}

export interface Recipe {
  name: string;
  description: string;
  cookTime: string;
  servings: number;
  difficulty: string;
  ingredients: Ingredient[];
  steps: string[];
  image: string;
}
