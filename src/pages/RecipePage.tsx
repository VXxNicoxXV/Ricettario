import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router"
import { ArrowLeft } from "lucide-react";
import Button from "../components/Button";
import RecipeForm from "../components/RecipeForm";
import Loading from "../components/Loading";
import ErrorBox from "../components/ErrorBox";
import NotFoundPage from "./NotFoundPage";
import { useRecipes } from "../context/RecipeContext";
import type { RecipeInput } from "../data/recipe";
import { formatMinutes } from "../utils/time";

const RecipePage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate()
    const { status, recipes, categories, reload, updateRecipe, getCategoryName } = useRecipes();

    const recipe = recipes.find(r => r.id === id);

    useEffect(() => {
        document.title = recipe ? `${recipe.title} | Ricettario` : "Ricetta | Ricettario"
    }, [recipe])

    async function onUpdateRecipe(data: RecipeInput) {
        await updateRecipe(id!, data);
        navigate("/")
    }

    if (!recipe) {
        if (status === 'loading') return <Loading />
        if (status === 'error') {
            return <ErrorBox message="Non riesco a caricare la ricetta." onRetry={reload} />
        }
        return <NotFoundPage title="Ricetta non trovata" message="Questa ricetta non esiste (o è stata eliminata)." />
    }

    return (
        <section className="flex justify-center p-6">
            <div className="w-full max-w-md">
                <div className="flex items-center mb-4 gap-3">
                    <Link to={'/'}>
                        <Button onlyIcon variant="secondary">
                            <ArrowLeft />
                        </Button>
                    </Link>
                    <h1 className="font-bold text-4xl">{recipe.title}</h1>
                </div>

                {/* dettaglio */}
                <div className="mb-8 opacity-70">
                    <p>{getCategoryName(recipe.categoryId)}</p>
                    <p>
                        {formatMinutes(recipe.minutes)} · {recipe.servings} persone · {recipe.difficulty}
                        {recipe.vegetarian && ' · vegetariana'}
                    </p>
                </div>

                {/* modifica */}
                <h2 className="font-bold text-2xl mb-4">Modifica ricetta</h2>
                <RecipeForm
                    key={JSON.stringify(recipe)}
                    categories={categories}
                    defaultValues={recipe}
                    onSubmit={onUpdateRecipe}
                />
            </div>
        </section>
    )
}

export default RecipePage
