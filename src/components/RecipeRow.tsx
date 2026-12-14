import { useState } from "react";
import { Check, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import type { Recipe } from "../data/recipe";
import { cn } from "../utils/cn";
import { formatMinutes } from "../utils/time";
import Button from "./Button";

type RecipeRowProps = {
    recipe: Recipe;
    categoryName: string;
    inWeek: boolean;
    onToggleWeek: () => void;
    onDelete: () => Promise<void>;
    onEdit: () => void;
}

const RecipeRow = ({ recipe, categoryName, inWeek, onToggleWeek, onDelete, onEdit }: RecipeRowProps) => {
    const [isDeleting, setIsDeleting] = useState(false);

    async function handleDelete() {
        setIsDeleting(true);
        await onDelete();
        setIsDeleting(false);
    }

    return (
        <div
            className={cn(
                "flex flex-col gap-4 p-5 rounded-3xl border border-gray-300",
                inWeek && "border-blue-600 bg-blue-50",
            )}
        >
            {/* titolo + pulsanti */}
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="font-semibold text-lg">{recipe.title}</p>
                    <p className="opacity-60">{categoryName}</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" onlyIcon onClick={onEdit}>
                        <Pencil />
                    </Button>
                    <Button
                        variant="danger"
                        onlyIcon
                        disabled={isDeleting}
                        onClick={handleDelete}
                    >
                        {isDeleting ? <Loader2 className="animate-spin" /> : <Trash2 />}
                    </Button>
                </div>
            </div>

            {/* dettagli */}
            <p className="opacity-60 text-sm">
                {formatMinutes(recipe.minutes)} · {recipe.servings} persone · {recipe.difficulty}
                {recipe.vegetarian && ' · vegetariana'}
            </p>

            {/* settimana */}
            <Button
                variant={inWeek ? 'primary' : 'tertiary'}
                className="w-fit"
                onClick={onToggleWeek}
            >
                {inWeek ? <><Check /> Nella settimana (togli)</> : <><Plus /> Aggiungi alla settimana</>}
            </Button>
        </div>
    )
}

export default RecipeRow
