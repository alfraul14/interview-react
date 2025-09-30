import { useState } from "react";

import "./app.css";

type Quote = { quote: string; author: string };

const FetchButton = ({ onFetch }: { onFetch: () => void }) => {
	return <button onClick={onFetch}>Obtener nueva frase</button>;
};

export const Question1 = () => {
	const [count, setCount] = useState(0);
	const [quote, setQuote] = useState<Quote[] | null>(null);

	const fetchData = async () => {
		try {
			const response = await fetch("https://api.breakingbadquotes.xyz/v1/quotes");
			if (!response.ok) {
				throw new Error(`Error HTTP: ${response.status}`);
			}
			const data: Quote[] = await response.json();
		} catch (error) {
			console.error("Error en fetchData:", error);
		}
	};

	return (
		<div className="container">
			<h1>Question1</h1>
			<div className="buttonGroups">
				<button onClick={() => setCount((c) => c + 1)}>Incrementar ({count})</button>
				<FetchButton onFetch={fetchData} />
			</div>
			<pre>{quote ? JSON.stringify(quote, null, 2) : "Cargando..."}</pre>
		</div>
	);
};
