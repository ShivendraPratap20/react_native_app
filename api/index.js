import axios from "axios";

const API_KEY = process.env.API_KEY;
const API_URL = `https://pixabay.com/api/?key=${API_KEY}`;

export const api_call = async (params)=>{

    try {
        const response = await axios.get(`${API_URL}${params}`)
        return response;
    } catch (error) {
        console.log(`Fetching error ${error}`);
        return {success:false, msg:'Something went wrong'};
    }
}