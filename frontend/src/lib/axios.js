import axios from "axios";

const api = axios.create({
    // baseURL:'http://localhost:3000'
    baseUrl:'https://mern-bookstore-mnur.onrender.com'
})
export default api
