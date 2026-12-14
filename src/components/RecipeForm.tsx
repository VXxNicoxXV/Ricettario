import { useState } from "react";
import { Loader2, Plus, Save } from "lucide-react";
import { difficulties, type Category, type Difficulty, type RecipeInput } from "../data/recipe";
import Button from "./Button";

type RecipeFormProps = {
    categories: Category[];
    defaultValues?: RecipeInput;
    onSubmit: (data: RecipeInput) => Promise<void>;
}

// numeri convertiti solo all'invio per evitare campo vuoto come 0 e per evitare
// che l'input mostri 0 all'inizio
type FormValues = {
    title: string;
    minutes: string;
    servings: string;
    difficulty: Difficulty;
    vegetarian: boolean;
    categoryId: string;
}

type FormErrors = {
    title?: string;
    minutes?: string;
    servings?: string;
}

function getInitialValues(categories: Category[], defaultValues?: RecipeInput): FormValues {
    if (defaultValues) {
        return {
            title: defaultValues.title,
            minutes: String(defaultValues.minutes),
            servings: String(defaultValues.servings),
            difficulty: defaultValues.difficulty,
            vegetarian: defaultValues.vegetarian,
            categoryId: defaultValues.categoryId,
        }
    }
    return {
        title: "",
        minutes: "",
        servings: "",
        difficulty: 'facile',
        vegetarian: false,
        categoryId: categories[0]?.id ?? "",
    }
}

function validate(values: FormValues): FormErrors {
    const errors: FormErrors = {};

    if (!values.title.trim()) {
        errors.title = 'Titolo obbligatorio';
    }
    if (!(Number(values.minutes) > 0)) {
        errors.minutes = 'I minuti devono essere un numero maggiore di 0';
    }
    if (!(Number(values.servings) > 0)) {
        errors.servings = 'Le persone devono essere un numero maggiore di 0';
    }

    return errors;
}

const inputClass = "bg-gray-200 rounded-full w-full py-2 px-4";

const RecipeForm = ({ categories, defaultValues, onSubmit }: RecipeFormProps) => {
    const [values, setValues] = useState(() => getInitialValues(categories, defaultValues));
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setSubmitError("");

        const newErrors = validate(values);
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        setIsSubmitting(true);
        try {
            await onSubmit({
                title: values.title.trim(),
                minutes: Number(values.minutes),
                servings: Number(values.servings),
                difficulty: values.difficulty,
                vegetarian: values.vegetarian,
                categoryId: values.categoryId,
            });
        } catch {
            setSubmitError('Non è stato possibile salvare la ricetta. Riprova.');
        }
        setIsSubmitting(false);
    }

    function resetForm() {
        setValues(getInitialValues(categories, defaultValues));
        setErrors({});
        setSubmitError("");
    }

    return (
        <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-4">
            <label className="flex flex-col gap-1">
                <span className="text-sm font-semibold">Titolo</span>
                <input
                    className={inputClass}
                    value={values.title}
                    onChange={e => setValues(prev => ({ ...prev, title: e.target.value }))}
                />
            </label>
            {errors.title && <p className="text-red-500 text-xs">{errors.title}</p>}

            <label className="flex flex-col gap-1">
                <span className="text-sm font-semibold">Categoria</span>
                <select
                    className={inputClass}
                    value={values.categoryId}
                    onChange={e => setValues(prev => ({ ...prev, categoryId: e.target.value }))}
                >
                    {categories.map(category =>
                        <option key={category.id} value={category.id}>{category.name}</option>
                    )}
                </select>
            </label>

            <label className="flex flex-col gap-1">
                <span className="text-sm font-semibold">Minuti</span>
                <input
                    className={inputClass}
                    type="number"
                    value={values.minutes}
                    onChange={e => setValues(prev => ({ ...prev, minutes: e.target.value }))}
                />
            </label>
            {errors.minutes && <p className="text-red-500 text-xs">{errors.minutes}</p>}

            <label className="flex flex-col gap-1">
                <span className="text-sm font-semibold">Persone</span>
                <input
                    className={inputClass}
                    type="number"
                    value={values.servings}
                    onChange={e => setValues(prev => ({ ...prev, servings: e.target.value }))}
                />
            </label>
            {errors.servings && <p className="text-red-500 text-xs">{errors.servings}</p>}

            <label className="flex flex-col gap-1">
                <span className="text-sm font-semibold">Difficoltà</span>
                <select
                    className={inputClass}
                    value={values.difficulty}
                    onChange={e => setValues(prev => ({ ...prev, difficulty: e.target.value as Difficulty }))}
                >
                    {difficulties.map(difficulty =>
                        <option key={difficulty} value={difficulty}>{difficulty}</option>
                    )}
                </select>
            </label>

            <label className="flex items-center gap-2">
                <input
                    type="checkbox"
                    checked={values.vegetarian}
                    onChange={e => setValues(prev => ({ ...prev, vegetarian: e.target.checked }))}
                />
                <span>Ricetta vegetariana</span>
            </label>

            {submitError && <p className="text-red-500 text-sm">{submitError}</p>}

            <div className="flex gap-4">
                <Button disabled={isSubmitting} className="w-fit">
                    {isSubmitting ? <Loader2 className="animate-spin" /> : defaultValues ? <Save /> : <Plus />}
                    {defaultValues ? 'Salva modifiche' : 'Aggiungi ricetta'}
                </Button>
                {defaultValues && (
                    <Button
                        type="button"
                        disabled={isSubmitting}
                        onClick={resetForm}
                        variant="tertiary"
                    >Annulla modifica</Button>
                )}
            </div>
        </form>
    )
}

export default RecipeForm
