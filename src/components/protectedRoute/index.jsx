import { useEffect } from "react"
import { Navigate, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const ProtectedRoute=({Component})=>{
    const navigate = useNavigate();

    const token = Cookies.get("myToken");



    useEffect(()=>{

        if(token === undefined){
            navigate("/login")
        }


    },[])

    return(
        <Component/>

    )
}
export default ProtectedRoute;