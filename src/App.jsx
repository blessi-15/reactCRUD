import React from 'react'
import { BrowserRouter,Routes,Route,Navigate} from 'react-router-dom'
import GetPage from './pages/GetPage'
import Error from "./pages/Error"
import AddUsers from "./pages/AddUsers"
import "./index.css"
import UpdatePage from "./pages/UpdatePage"
import Fetch from "./pages/Fetch"
let App=()=>{
  return(
    <div>
      {/* <BrowserRouter>
      <Routes>
        <Route path='/add' element={<AddUsers/>}/>
        <Route path="/" element={<GetPage/>}/>
        <Route path='/edit/:id' element={<UpdatePage/>}/>
        <Route path="*" element={<Navigate to="/pagenotfound" />}/>
        <Route path="/pagenotfound" element={<Error/>}/>
      </Routes>
      </BrowserRouter> */}
      <Fetch/>
    </div>
  )
}
export default App
// usestate useeffect brouserrouter with props
// state sideeffect 