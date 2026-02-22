import { BrowserRouter ,Routes ,Route } from "react-router-dom";
import Login  from "./components/login";
import Home from "./components/home";
import Job from "./components/job";
import DetailedJobs from "./components/DetailedJobs";
import NotFound from "./components/notFound";
import ProtectedRoute from "./components/protectedRoute";
const App= ()=>{

  return(
        <BrowserRouter>
        <Routes>
          <Route path='/' element={<ProtectedRoute Component ={Home}/>} />
          <Route path='/Login' element={<Login/>} />
          <Route path='/Job' element={<ProtectedRoute Component ={Job}/>} />
          <Route path='/Job/:id' element={<ProtectedRoute Component ={DetailedJobs}/>} />
          <Route path='/*' element={<NotFound/>} />
        </Routes>
        </BrowserRouter>
  )
}
export default App;