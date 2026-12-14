import { Loader2 } from "lucide-react";

const Loading = () => {
    return (
        <div className="flex items-center justify-center gap-2 py-12 opacity-60">
            <Loader2 className="animate-spin" /> Caricamento...
        </div>
    )
}

export default Loading
