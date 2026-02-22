import { useEffect, useState } from 'react';
import Cookies from "js-cookie";
import './index.css';


const emparray=()=>[
    {
        id : "FULLTIME",
        title : "Full-Time"
    },
    {
        id: "PARTTIME",
        title :"Part Time"
    },
    {
        id : "FREELAMCE",
        title : "Freelance"
    },
    {
        id : "INTERNSHIP",
        title : "Internship"
    }
];

const Salaryarray=()=>[

    {
        id : "1000000",
        title :"10 LPA and above"
    }, 
        {
        id : "2000000",
        title :"20 LPA and above"
    },
            {
        id : "3000000",
        title :"30 LPA and above"
    },
                {
        id : "4000000",
        title :"40 LPA and above"
    }
]


const filterSection =({onchangeDisplay ,onchangesal})=>{
    const [allValues , setValues] = useState({
        profileObj : []
    })

    const token = Cookies.get("myToken")


    useEffect(()=>{

        const fetchProfile = async()=>{
            const api = "https://apis.ccbp.in/profile"

            const options ={
                method : "GET",
                headers :{
                    Authorization : `Bearer ${token}` 
                }
            }
      
      

            const res = await fetch (api ,options);
            const data = await res.json();
            
            if(res.ok){
                setValues({...allValues , profileObj : data.profile_details})
            }


        }
        fetchProfile()
    },[]);

    const displayprofile=()=>(
         <div className='container card mt-3 shadow rounded bg-info text-white'>
            <div className='row'>
                <div className='col-12 '>
                    <img src={allValues.profileObj.profile_image_url} width={"80px"} />
                    <h3>{allValues.profileObj.name}</h3>
                    <h5>{allValues.profileObj.short_bio}</h5>
                </div>
            </div>
        </div>
    )

    const displayEmpFilter=()=>{

        const onchangeType=(e)=>{

            onchangeDisplay(e.target.value , e.target.checked)

        }

        
        
        return (
            <ul>
            {
                emparray().map(each=>(
                    <li style={{listStyle : "none"}}  key={each.id}>
                        <input onChange={onchangeType}  className='mr-3' type='checkbox' id={each.id} value={each.id}/>
                        <label htmlFor={each.id}>{each.title}</label>
                    </li>
                ))
                
            }
        </ul>
        )


    };
    const displaySalFilter=()=>{
        const onchangeSalary =(e)=>{
            onchangesal(e.target.value)
        }

        return(
            <ul>
                {
                    Salaryarray().map(each=>(
                        <li style={{listStyle : "none"}} key={each.id}>
                            <input onChange={onchangeSalary} className='mr-3' name='salary'
                            type='radio' value={each.id} id={each.id}/>
                            <label htmlFor={each.id}>{each.title}</label>
                        </li>
                    ))
                }
            </ul>
        )



    }


    return (
        <div>
        
            {displayprofile()}
            <hr></hr>
            <h5>Type of Employment</h5>
            {displayEmpFilter()}
            <hr></hr>
            <h5>Salary Range</h5>
            {displaySalFilter()}

         
           


        </div>
       
       
    )
}
export default filterSection;
