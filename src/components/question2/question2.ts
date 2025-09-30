import axios from "axios";

const authAPI = axios.create({
	baseURL: "http://localhost:3000/api",
});

export { authAPI };
