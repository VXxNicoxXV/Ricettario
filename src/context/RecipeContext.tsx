import { createContext, use, useEffect, useState, type ReactNode } from "react";
import type { Category, Recipe, RecipeInput } from "../data/recipe";
import { env } from "../utils/env";

// caricamento errore e dati stanno in un unico stato, evita soprattutto i bug in cui le variabili 
// separate si contraddicono, errore che resta dopo riprova (error che resta true e status success)
type DataState = {
    status: 'loading' | 'error' | 'success';
    recipes: Recipe[];
    categories: Category[];
}

type RecipeContextType = DataState & {
    reload: () => Promise<void>;
    addRecipe: (data: RecipeInput) => Promise<void>;
    updateRecipe: (id: string, data: RecipeInput) => Promise<void>;
    deleteRecipe: (id: string) => Promise<void>;
    getCategoryName: (categoryId: string) => string;
    // vengono salvati solo gli id, il resto lo ricaviamo dalle ricette
    weekIds: string[];
    weekRecipes: Recipe[];
    weekMinutes: number;
    addToWeek: (id: string) => void;
    removeFromWeek: (id: string) => void;
}

export const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

type RecipeProviderProps = {
    children: ReactNode;
}

const jsonHeaders = { 'Content-Type': 'application/json' };

const RecipeProvider = ({ children }: RecipeProviderProps) => {
    const [data, setData] = useState<DataState>({ status: 'loading', recipes: [], categories: [] });
    const [weekIds, setWeekIds] = useState<string[]>([]);

    async function load() {
        setData(prev => ({ ...prev, status: 'loading' }));
        try {
            const [recipesRes, categoriesRes] = await Promise.all([
                fetch(`${env.backendUrl}/recipes`),
                fetch(`${env.backendUrl}/categories`),
            ]);
            if (!recipesRes.ok || !categoriesRes.ok) {
                throw new Error('Errore del server');
            }
            const recipes: Recipe[] = await recipesRes.json();
            const categories: Category[] = await categoriesRes.json();
            setData({ status: 'success', recipes, categories });
        } catch {
            setData(prev => ({ ...prev, status: 'error' }));
        }
    }

    useEffect(() => {
        load();
    }, [])

    // se la chiamata fallisce lancia un errore, chi chiama la funzione lo intercetta e mostra il messaggio
    // lo stato viene aggiornato solo dopo che il server ha risposto bene, così la lista resta com'era
    async function addRecipe(input: RecipeInput) {
        const res = await fetch(`${env.backendUrl}/recipes`, {
            method: 'POST',
            body: JSON.stringify(input),
            headers: jsonHeaders,
        });
        if (!res.ok) throw new Error('Salvataggio non riuscito');
        const created: Recipe = await res.json();
        setData(prev => ({ ...prev, recipes: [...prev.recipes, created] }));
    }

    async function updateRecipe(id: string, input: RecipeInput) {
        const res = await fetch(`${env.backendUrl}/recipes/${id}`, {
            method: 'PUT',
            body: JSON.stringify(input),
            headers: jsonHeaders,
        });
        if (!res.ok) throw new Error('Salvataggio non riuscito');
        const updated: Recipe = await res.json();
        setData(prev => ({
            ...prev,
            recipes: prev.recipes.map(recipe => recipe.id === id ? updated : recipe),
        }));
    }

    async function deleteRecipe(id: string) {
        const res = await fetch(`${env.backendUrl}/recipes/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Eliminazione non riuscita');
        setData(prev => ({ ...prev, recipes: prev.recipes.filter(recipe => recipe.id !== id) }));
        // se la ricetta era nella settimana, esce anche da lì
        setWeekIds(prev => prev.filter(weekId => weekId !== id));
    }

    function getCategoryName(categoryId: string) {
        return data.categories.find(category => category.id === categoryId)?.name ?? 'Senza categoria';
    }

    function addToWeek(id: string) {
        // controllo duplicati ricette
        setWeekIds(prev => prev.includes(id) ? prev : [...prev, id]);
    }

    function removeFromWeek(id: string) {
        setWeekIds(prev => prev.filter(weekId => weekId !== id));
    }

    // i totali li calcolo dalle ricette aggiornate, così se cambiano i minuti il totale cambia da solo
    const weekRecipes = data.recipes.filter(recipe => weekIds.includes(recipe.id));
    const weekMinutes = weekRecipes.reduce((total, recipe) => total + recipe.minutes, 0);

    return (
        <RecipeContext value={{
            ...data,
            reload: load,
            addRecipe,
            updateRecipe,
            deleteRecipe,
            getCategoryName,
            weekIds,
            weekRecipes,
            weekMinutes,
            addToWeek,
            removeFromWeek,
        }}>{children}</RecipeContext>
    )
}

export default RecipeProvider

export function useRecipes() {
    const context = use(RecipeContext);
    if (!context) {
        throw new Error('useRecipes deve essere usato da un componente che è all\'interno di <RecipeProvider />')
    }
    return context;
}
