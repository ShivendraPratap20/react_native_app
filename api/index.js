import axios from "axios";

const API_KEY = '53444267-2e6be2a23a42f4b0124640dd4';
const API_URL = `https://pixabay.com/api/?key=${API_KEY}`;

export const api_call = async (params)=>{

    try {
        const response = await axios.get(`https://pixabay.com/api/?key=53444267-2e6be2a23a42f4b0124640dd4&${params}`)
        return response;
    } catch (error) {
        console.log(`Fetching error ${error}`);
        return {success:false, msg:'Something went wrong'};
    }
}