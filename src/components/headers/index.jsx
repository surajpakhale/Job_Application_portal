import './index.css';
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';




const Header =()=>{
  const navigate = useNavigate();

    const onLogout=()=>{
    Cookies.remove ("myToken");
    navigate("/login");


    

  };





    return(

<div>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">

        <Link className="navbar-brand  logo" to="/">
          Job Port
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navmenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navmenu" >
          <ul className="navbar-nav mx-auto " >
            <li className="nav-item mx-5 ">
              <Link className="nav-link" to ="/">Home</Link>
            </li>

            <li className="nav-item mx-5">
              <Link className="nav-link" to="/Job">Jobs</Link>
            </li>

          </ul>
        </div>
        <button onClick={onLogout} className='btn btn-primary'>Logout</button>




      </div>
    </nav>


   
</div>

        
    )
};
export default Header;


