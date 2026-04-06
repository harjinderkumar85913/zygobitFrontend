import axios from "axios"
const BASE_URL = "http://localhost:4009/api"
class apiService{

regiter(data){
return axios.post(BASE_URL +"/user/register",data)
}

login(data){
return axios.post(BASE_URL +"/user/login",data)
}


}

export default new apiService