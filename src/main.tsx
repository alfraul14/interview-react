import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { Question1 } from "./components/question1/Question1.tsx";

import "./index.css";

const rootEl = document.getElementById("root");
if (!rootEl) {
	throw new Error("No se encontró el elemento root");
}

createRoot(rootEl).render(
	<StrictMode>
		<Question1 />
	</StrictMode>,
);
