import { useEffect } from "react"
import { Link } from "react-router"
import Button from "../components/Button"

type NotFoundPageProps = {
    title?: string;
    message?: string;
}

const NotFoundPage = ({
    title = "Pagina non trovata",
    message = "L'indirizzo che hai aperto non esiste.",
}: NotFoundPageProps) => {

    useEffect(() => {
        document.title = `${title} | Ricettario`
    }, [title])

    return (
        <section className="flex justify-center p-6">
            <div className="w-full max-w-2xl text-center py-12">
                <h1 className="font-bold text-4xl mb-4">{title}</h1>
                <p className="opacity-60 mb-8">{message}</p>
                <Link to="/">
                    <Button>Torna alle ricette</Button>
                </Link>
            </div>
        </section>
    )
}

export default NotFoundPage
