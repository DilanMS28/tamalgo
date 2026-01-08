type OrderDisplayProps = {
    amount: number;
    text: string;
}

export default function OrderDisplay({ amount, text }: OrderDisplayProps) {
    return (
        <p className="font-bold rounded-full grid grid-cols-1 gap-3 text-center text-lg">
            <span className="font-black text-6xl text-orange">
                {amount}
            </span>
            {text}
        </p>
    )
}
