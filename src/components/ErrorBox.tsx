import Button from "./Button";

type ErrorBoxProps = {
    message: string;
    onRetry: () => void;
}

const ErrorBox = ({ message, onRetry }: ErrorBoxProps) => {
    return (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
            <p className="text-red-500">{message}</p>
            <Button variant="secondary" onClick={onRetry}>Riprova</Button>
        </div>
    )
}

export default ErrorBox
