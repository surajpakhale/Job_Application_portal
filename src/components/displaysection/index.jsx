
import { IoStar } from "react-icons/io5";
import { MdLocationOn } from "react-icons/md";
import { HiBriefcase } from "react-icons/hi";
import './index.css';
import { Link } from "react-router-dom";

const DisplaySection = ({ eachCard }) => {
  return (
<Link to= {`/Job/${eachCard.id}`} style={{color :"black", textDecoration :"none"}}>
<li style={{listStyle:"none"}}>
      <div className="card h-100 shadow-sm mt-3 shadow">

      <div className="card-body rounded">

        <div className="d-flex align-items-center mb-3">
          <img
            src={eachCard.company_logo_url}
            alt="logo"
            className="me-3 img-fluid"
            style={{ width: "50px" }}
          />
          <h5 className="card-title mb-0 ml-2">
            {eachCard.title}
          </h5>
        </div>


        <p className="mb-2">
          <IoStar style={{ color: "gold" }} className="me-2 mr-2 mb-2" />
          {eachCard.rating}
        </p>

  
        <div className="d-flex flex-column flex-md-row justify-content-between">

          <div className="d-flex flex-wrap gap-3">
            <p className="text-muted mb-1 mr-3">
              <MdLocationOn className="me-1 mr-1" />
              {eachCard.location}
            </p>

            <p className="text-muted mb-1">
              <HiBriefcase className="me-1 mr-1" />
              {eachCard.employment_type}
            </p>
          </div>

          <h6 className="fw-bold text-success mt-2 mt-md-0">
            💰 {eachCard.package_per_annum}
          </h6>

        </div>

        <hr></hr>

        <h6 className="fw-bold">Description</h6>
        <p className="text-muted" style={{ textAlign: "justify" }}>
          {eachCard.job_description}
        </p>

      </div>
    </div>
</li>

</Link>
  );
};

export default DisplaySection;
