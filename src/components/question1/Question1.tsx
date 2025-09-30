export const Question1 = () => {
	const fetchData = async () => {
		try {
			const response = await fetch("dummyUrl");
			if (!response.ok) {
				throw new Error(`Error HTTP: ${response.status}`);
			}
			const data = await response.json();
		} catch (error) {
			console.error("Error en fetchData:", error);
			throw error;
		}
	};

	return <div>Question1</div>;
};
