import { useEffect } from "react"
import { Link, useNavigate } from "react-router"
import { ArrowLeft } from "lucide-react"
import Button from "../components/Button"
import RecipeForm from "../components/RecipeForm"
import Loading from "../components/Loading"
import ErrorBox from "../components/ErrorBox"
import { useRecipes } from "../context/RecipeContext"
import type { RecipeInput } from "../data/recipe"

const NewRecipePage = () => {
    const navigate = useNavigate();
    const { status, categories, reload, addRecipe } = useRecipes();

    useEffect(() => {
        document.title = "Nuova ricetta | Ricettario"
    }, [])

    async function onAddRecipe(data: RecipeInput) {
        await addRecipe(data);
        navigate('/');
    }

    return (
        <section className="flex justify-center p-6">
            <div className="w-full max-w-md">
                <div className="flex items-center gap-3 mb-4">
                    <Link to={'/'}>
                        <Button onlyIcon variant="secondary">
                            <ArrowLeft />
                        </Button>
                    </Link>
                    <h1 className="font-bold text-4xl">Nuova ricetta</h1>
                </div>

                {status === 'loading' && <Loading />}
                {status === 'error' && (
                    <ErrorBox message="Non riesco a caricare le categorie." onRetry={reload} />
                )}
                {status === 'success' && <RecipeForm categories={categories} onSubmit={onAddRecipe} />}
            </div>
        </section>
    )
}

export default NewRecipePage
