import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Plus } from "lucide-react";
import RecipeRow from "../components/RecipeRow";
import Button from "../components/Button";
import Loading from "../components/Loading";
import ErrorBox from "../components/ErrorBox";
import { useRecipes } from "../context/RecipeContext";

function HomePage() {
  const {
    status, recipes, reload, weekIds, addToWeek, removeFromWeek, deleteRecipe, getCategoryName,
  } = useRecipes();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [actionError, setActionError] = useState("");

  // la ricerca vive nell'indirizzo (?search=...) non in useState (aprirebbe sempre la lista completa),
  //  copiando il link si riapre la stessa lista
  const search = searchParams.get('search') || "";

  useEffect(() => {
    document.title = "Ricettario"
  }, [])

  function onSearch(value: string) {
    setSearchParams(value ? { search: value } : {}, { replace: true });
  }

  async function onDeleteRecipe(id: string) {
    setActionError("");
    try {
      await deleteRecipe(id);
    } catch {
      setActionError("Non è stato possibile eliminare la ricetta. Riprova.");
    }
  }

  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="flex justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* titolo */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-bold text-4xl">Le ricette</h1>
          <Link to={'/recipe/new'}>
            <Button>
              <Plus /> Aggiungi
            </Button>
          </Link>
        </div>

        {/* ricerca */}
        <input
          value={search}
          onChange={e => onSearch(e.target.value)}
          type="text"
          className="rounded-full bg-gray-200 p-4 mb-6 w-full"
          placeholder="Cerca per titolo..."
        />

        {actionError && <p className="text-red-500 mb-4">{actionError}</p>}

        {/* lista: caricamento, errore o ricette */}
        {status === 'loading' && <Loading />}

        {status === 'error' && (
          <ErrorBox
            message="Non riesco a caricare le ricette. Controlla che json-server sia acceso."
            onRetry={reload}
          />
        )}

        {status === 'success' && (
          <div className="flex flex-col gap-4">
            {filteredRecipes.length === 0
              ? <p>Non ci sono ricette!</p>
              : filteredRecipes.map(recipe =>
                <RecipeRow
                  key={recipe.id}
                  recipe={recipe}
                  categoryName={getCategoryName(recipe.categoryId)}
                  inWeek={weekIds.includes(recipe.id)}
                  onToggleWeek={() => weekIds.includes(recipe.id) ? removeFromWeek(recipe.id) : addToWeek(recipe.id)}
                  onDelete={() => onDeleteRecipe(recipe.id)}
                  onEdit={() => navigate(`/recipe/${recipe.id}`)}
                />
              )}
          </div>
        )}
      </div>
    </section>
  )
}

export default HomePage
