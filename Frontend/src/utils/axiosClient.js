import axios from 'axios'

const axiosClient=axios.create({
    baseURL:'http://localhost:3000',
    withCredentials:true,           //iske sath cookie ko attach kr dena browser ko bata rahe hai isse
    headers:{
        'Content-Type': 'application/json'
    }
});
export default axiosClient;