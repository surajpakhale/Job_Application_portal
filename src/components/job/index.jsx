import './index.css';
import Header from '../headers';
import { useEffect , useState } from 'react';
import Cookies from 'js-cookie';
import FilterSection from '../filtersection';
import DisplaySection from '../displaysection';


const Jobs=()=>{
 
    const [allValues , setValues] = useState({
        userArr : [],
        empType: [],
        userIn :"",
        salaryIn :"",

    });


    useEffect(()=>{
         const token = Cookies.get("myToken");
         const {empType , userIn , salaryIn} = allValues;
         console.log(salaryIn);
   
    

    const fetchUser= async()=>{
       
        const api = `https://apis.ccbp.in/jobs?employment_type=${empType}&minimum_package=${salaryIn}&search=${userIn}`

        const options={
            method : "GET",
            headers : {
                Authorization : `Bearer ${token}`
            }
        } 

        try {
            const res = await fetch(api,options);
             const data = await res.json();
             

             if(res.ok){

                setValues({...allValues , userArr : data.jobs});
                console.log(allValues.userArr);

             }else{

             }
            
            
        } catch (error) {
            console.log(error)
            
        }
        

    }
    fetchUser();

    },[allValues.userIn, allValues.empType, allValues.salaryIn]);

    const oninputdata =(e)=>{
        if(e.key === "Enter"){
            setValues({...allValues , userIn :e.target.value})

        }
        
    }
    const onchangeDisplay =(value , isChecked )=>{
       if (isChecked) {
      setValues(prev => ({
         ...prev,
         empType: [...prev.empType, value]
      }));
   } else {
      setValues(prev => ({
         ...prev,
         empType: prev.empType.filter(each => each !== value)
      }));
   }

    }

    const onchangesal=(value)=>{
        if(value){
            setValues(prev =>({
                ...prev,
                salaryIn: [...prev.salaryIn ,value]
            }));
        }

    }

    return (    
        <div>

            <Header/>
            
        
            <div className='container '>
                <div className='row'>
                    <div className='col-12 col-lg-4 order-1 order-lg-1 ' >
                        <FilterSection onchangeDisplay={onchangeDisplay} onchangesal={onchangesal} />
                    </div>
                    <div className='col-12 col-lg-8 order-2 order-lg-2'>
                        <br></br>
      <div className="form-inline  ">
      <input
      onKeyUp={oninputdata}
      className="form-control  forinput " type="search" placeholder="Search" aria-label="Search"/>
      
    </div>
         {allValues.userArr.length === 0 ? (
         <h3>Jobs Not Found</h3>
         ) : (
          <ul> 
                  {
                  allValues.userArr.map(each=> <DisplaySection key={each.id} eachCard={each} className="col-12 col-sm-6 col-lg-4 mb-4"/>)
                 } 
                 </ul>
            )}

        
                    </div>
                </div>
            </div>



        </div>
    )

};
export default Jobs;