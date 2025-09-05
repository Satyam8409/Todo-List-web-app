import { Routes, Route,Navigate  } from "react-router"
import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import { useDispatch,useSelector } from "react-redux"
import { useEffect } from "react"
import { checkAuth } from "./authSlice"
import CreateTask from "./pages/CreateTask"
import UpdateTask from "./pages/UpdateTask"
import Ai from "./pages/Ai"
import Admin from "./pages/Admin"
import AdminPanel from "./components/AdminPanel"
import AdminDelete from "./components/AdminDelete"
import ForgotPassword from "./pages/ForgotPassword"

/*Store variable data behaviour(refresh & tab close krte hi data loose kr deta hai)
    -jv v manually link type krke jate hai to pura page refresh hota hai, 
    -or refresh page hote hi store variable v apna data loose kr deta hai, pata hai ye to
    -isse bachne ke liye use NavLink isse page refresh nhi hota hai or store variable apna state maintain krta hai
*/

export default function App(){
    const {isAuthenticated,loading,error,user}= useSelector((state)=>state.authen);
    const dispatch=useDispatch();
    // console.log(isAuthenticated, 'app ka ');

    useEffect(()=>{
        dispatch(checkAuth());
    },[])

    if(loading){
        return( <div className="min-h-screen flex justify-center items-center"><span className="loading loading-spinner loading-lg"></span></div>)
    }

    // console.log("HomePage Rendered");
    // console.log("User:", user?.firstName);

    
    return(
        <>
            <Routes>
                <Route path="/" element={isAuthenticated?<HomePage></HomePage>:<Navigate to="/signup"></Navigate>}></Route>
                <Route path="/login" element={isAuthenticated?<Navigate to='/'/>:<Login/>}></Route> {/* <Route path="/login" element={isAuthenticated?<HomePage/>:<Login/>}></Route> */}
                <Route path="/signup" element={isAuthenticated?<Navigate to='/'/>:<Signup/>}></Route>
                <Route path="/createTask" element={isAuthenticated?<CreateTask></CreateTask>:<Navigate to='/'/>}></Route>
                <Route path="/updateTask/:id" element={isAuthenticated?<UpdateTask></UpdateTask>:<Navigate to='/'/>}></Route>
                <Route path="/ai" element={isAuthenticated?<Ai></Ai>:<Navigate to='/'/>}></Route>
                <Route path="/admin" element={isAuthenticated && user?.role==='admin' ? <Admin></Admin> : <Navigate to='/'></Navigate>}></Route>
                <Route path="/admin/create" element={isAuthenticated && user?.role==='admin'? <AdminPanel></AdminPanel> :<Navigate to='/'></Navigate>}></Route>
                <Route path="/admin/delete" element={isAuthenticated && user?.role==='admin'? <AdminDelete></AdminDelete> :<Navigate to='/'></Navigate>}></Route>
                <Route path="/forgot-password" element={<ForgotPassword/>}/>
            </Routes>
        </>
    )
}
