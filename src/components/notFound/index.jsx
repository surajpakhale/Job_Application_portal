import './index.css';
import notFoundImg from '../../assets/404.jpg';
const NotFound=()=>{


    return(
        <div className='w-100 text-center'>
            <img src={notFoundImg} alt="404 Not Found" className='w-50 img-fluid' />


           

 
            <h1> Please enter a correct path !!!</h1>
     
        </div>


    )

}
export default NotFound;