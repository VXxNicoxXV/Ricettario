export type Difficulty = 'facile' | 'media' | 'difficile';

export type Category = {
    id: string;
    name: string;
}

export type Recipe = {
    id: string;
    title: string;
    minutes: number;
    servings: number;
    difficulty: Difficulty;
    vegetarian: boolean;
    categoryId: string;
}

// i dati di una ricetta senza l'id (l'id viene creato da json-server)
export type RecipeInput = Omit<Recipe, 'id'>

export const difficulties: Difficulty[] = ['facile', 'media', 'difficile'];
