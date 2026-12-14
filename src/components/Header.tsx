import { Link } from "react-router";
import { useRecipes } from "../context/RecipeContext";
import { formatMinutes } from "../utils/time";

const Header = () => {
    const { weekRecipes, weekMinutes } = useRecipes();

    return (
        <header className="p-4 bg-gray-200 flex items-center justify-between gap-4 sticky top-0 z-10">
            <Link to="/" className="font-bold text-xl">Ricettario</Link>
            <p className="text-sm">
                Settimana: <span className="font-semibold">{weekRecipes.length} {weekRecipes.length === 1 ? 'ricetta' : 'ricette'}</span>
                {' '}({formatMinutes(weekMinutes)})
            </p>
        </header>
    )
}

export default Header
