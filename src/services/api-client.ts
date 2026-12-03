console.log("RAWG API key loaded:", Boolean(import.meta.env.VITE_RAWG_API_KEY));
import axios from "axios";

export default axios.create({
    baseURL: "https://api.rawg.io/api",
    params: {
        key: import.meta.env.VITE_RAWG_API_KEY,
    },
});