import './index.css';
import Header from '../headers';
import { Link } from 'react-router-dom';
import HomeImage from '../../assets/homeimg.jpg';

const Home = () => {

  return (
    <div className='bg-light text-dark w-100 ' style={{height :"100vh"}}>
    
        <Header/>
         
        <div className='container'>
            <div className='row align-item-center'>
                <div className='col-12 col-md-6'>
                     
                    <h1 className='fw-bold mt-4 '>
                        Find the Job, That Fits Your Life
                    </h1>
                    <p> Millions of people are searching for jobs, salary information,
                      and company reviews. Find the job that fits your abilities
                     and potential.</p>
                     <Link to="/Job" className='btn btn-info'>find jobs</Link>

                     <br></br>
                     <br></br>

                     

                     <p className='forjustify' >Build your IT career with curiosity and continuous learning.
                        Every bug you fix makes you a stronger developer.
                        Skills and consistency matter more than shortcuts.
                        Technology changes fast, so keep upgrading yourself.
                        Small daily practice leads to big career growth.
                        Confidence comes from building real projects.
                        Start today, stay focused, and create your future in IT.
                         </p>
                    
                </div>

                <div className="col-12 col-md-6 text-center mt-4">
                    <img
                        src={HomeImage}
                        alt="job"
                        className="img-fluid  shadow"
                        style={{ height: "500px" }}
                    />
    </div>
            </div>
        </div>
    </div>
   
  );
};

export default Home;


 // <div className="bg-light text-dark w-100">
    //   <Header />

    //   <div className="container" style={{ minHeight: "100vh" }}>
    //     <div className="row align-items-center h-100">

    //       <div className="col-12 col-md-6">

    //         <h1 className="fw-bold mb-4">
    //           Find the Job, That Fits Your Life
    //         </h1>

            // <p className="mb-4">
            //   Millions of people are searching for jobs, salary information,
            //   and company reviews. Find the job that fits your abilities
            //   and potential.
            // </p>

    //         <Link to="/Job" className="btn btn-info px-4">
    //           Find Jobs
    //         </Link>

    //       </div>

    //     </div>
    //   </div>

    // </div>