import './index.css';
import LoginImg from '../../assets/loginIMG.jpg';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { Navigate, useNavigate } from 'react-router-dom';

const Login = () => {

    const navigate = useNavigate();
    const token = Cookies.get("myToken");

    useEffect(()=>{

        if(token !== undefined){
            navigate("/");
        }
    },[])
    
    const [allValues , setValues] = useState({

        username : "",
        password : "",
        errormsg :""
    });



    const handlesubmit = async(e)=>{
        e.preventDefault();

        const api = "https://apis.ccbp.in/login";

        let tempUsername ;
        let tempPassword;
        if(allValues.username === "suraj" && allValues.password === "suraj123"){
          tempUsername = "rahul";
          tempPassword = "rahul@2021"
        }
        const userDetails ={

            username : tempUsername,
            password : tempPassword

        }
        const options ={
            method : "POST",
            body : JSON.stringify(userDetails)
        }
        try {
            const res = await fetch(api,options);
            const data = await res.json();

            if(res.ok){
                setValues({...allValues , errormsg:""})
                Cookies.set("myToken" , data.jwt_token);
                navigate("/");
            }else{
                setValues({...allValues, errormsg : data.error_msg})
            }
            
            
        } catch (error) {


            
        }

    }
  return (
    <div className='login-cont'>

  
        <img 
          src={LoginImg} 
          alt='loginimage' 
          className='img-fluid rounded-300 shadow login-img'
          
        />
      

      <form onSubmit={handlesubmit} className='shadow p-4 form-bg'>
        <h1 className='text-white text-center mb-4'>Login</h1>

        <div className="form-group mb-3">
          <label className='text-white'>Username :</label>
          <input
          onChange={(e)=>setValues({...allValues , username : e.target.value})}
           type="text"
           className="form-control" />
        </div>

        <div className="form-group mb-3">
          <label className='text-white'>Password</label>
          <input
          onChange={(e)=>setValues({...allValues, password :e.target.value})} type="password" className="form-control" />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button> <br></br>
        <br></br>
        <b className='text-white'>{allValues.errormsg}</b>
        
      </form>

    </div>
  );
};

export default Login;
