import {BrowserRouter, Routes, Route} from 'react-router-dom'

import SignUp from './pages/SignUp/SignUp'
import SignIn from './pages/SignIn/SignIn'
import CreateApplication from './pages/CreateApplication/CreateApplication'
import MyApplication from './pages/MyApplication/MyApplication'
import AdminApplication from './pages/AdminApplication/AdminApplication'



function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path = "/signUp" element = {<SignUp/>}/>
          <Route path= "/signIn" element = {<SignIn/>}/>
          <Route path = "/createApplication" element = {<CreateApplication/>}/>
          <Route path = "/myApplication" element = {<MyApplication/>}/>
          <Route path = "/adminApplication" element = {<AdminApplication/>}/>
        </Routes>
    </BrowserRouter>
  );
}

export default App;
