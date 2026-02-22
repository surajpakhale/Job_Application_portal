import { useParams } from 'react-router-dom';
import { IoStar } from "react-icons/io5";
import { MdLocationOn } from "react-icons/md";
import { HiBriefcase } from "react-icons/hi";
import './index.css';
import { useEffect, useState } from 'react';
import Cookies from "js-cookie";

const DetailedJobs = () => {

    const [allValues, setValues] = useState({
        userArr: {},
        salArr : []
        
   
    });

    const token = Cookies.get("myToken");
    const { id } = useParams();

    useEffect(() => {

        const fetchdetailuser = async () => {

            const api = `https://apis.ccbp.in/jobs/${id}`;

            const options = {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            try {
                const res = await fetch(api, options);
                const data = await res.json();
                console.log(data);

                if (res.ok) {
                    setValues({
                         userArr: data.job_details,
                        salArr: data.similar_jobs
                        });
                   
                    
                    
                    
                   
                }

            } catch (error) {
                console.log(error);
            }
        };

        fetchdetailuser();

    }, [id]);

    const { userArr } = allValues;
    const {salArr} = allValues;
  
    if (!userArr || Object.keys(userArr).length === 0) {
        return <h2 className="text-center mt-5">Loading...</h2>;
    }

    return (

        <div className='container shadow mt-4 p-4'>
            <div className='row'>
                <div className='col-12 col-md-12'>

                    <div className="d-flex align-items-center mb-3">
                        <img
                            src={userArr.company_logo_url}
                            alt="logo"
                            className="me-3 img-fluid"
                            style={{ width: "50px" }}
                        />

                        <h5 className="mb-0 ms-3 ml-3">
                            {userArr.title}
                        </h5> 
                    </div>

                    <p className="mb-2">
             <IoStar style={{ color: "gold" }} className=" mr-2 mb-2" />
                     {userArr.rating}
                    </p>



                    <div className="d-flex flex-column flex-md-row justify-content-between ">
                   
                             <div className="d-flex flex-wrap gap-3">
                               <p className="text-muted mb-1 mr-3">
                                 <MdLocationOn className="me-1 mr-1" />
                                 {userArr.location}
                               </p>
                   
                               <p className="text-muted mb-1">
                                 <HiBriefcase className="me-1 mr-1" />
                                 {userArr.employment_type}
                               </p>
                             </div>
                   
                             <h6 className="fw-bold text-success mt-2 mt-md-0 ">
                               💰 {userArr.package_per_annum}
                             </h6>
                   
                           </div>

                    <hr />

                    <h6>Description</h6>
                    <p>{userArr.job_description}</p>

                     <h6>Skills</h6>

<div className="row">
  {userArr.skills && userArr.skills.map(skill => (
    <div key={skill.name} className="col-6 col-md-3 mb-2">
      <div className="d-flex align-items-center">
        <img className='p-2 '
          src={skill.image_url}
          alt={skill.name}
          style={{ width: "30px" }}
        />
        <p className="ms-2 mb-0">{skill.name}</p>
      </div>
    </div>
  ))}
</div>
<br></br>
<br></br>

     <h4>Similar Jobs</h4>

<div className="row ">
  {salArr && salArr.map(each => (
    <div key={each.id} className="col-12 col-md-4 mb-3 ">
      <div className="card p-3 shadow-sm bg-dark text-white">

        <div className="d-flex align-items-center mb-2 ">
          <img
            src={each.company_logo_url}
            alt="logo"
            style={{ width: "40px" }}
          />
          <h6 className="ms-2 ml-2">{each.title}</h6>
        </div>

        <p>
          <IoStar style={{ color: "gold" }} /> {each.rating}
        </p>

        <p className=" text-white">
          <MdLocationOn /> {each.location}
        </p>

        <p className="text-white">
          <HiBriefcase /> {each.employment_type}
        </p>

        <p style={{textAlign :"justify"}}>{each.job_description}</p>

      </div>
    </div>
  ))}
</div>
</div>
 </div>
</div>



    );
};

export default DetailedJobs;
