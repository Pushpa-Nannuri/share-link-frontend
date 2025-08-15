// App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Components/Home.jsx";
import Login from "./Components/Login.jsx";
import Signup from "./Components/SignUp.jsx"; 
import Fileupload from "./Components/Fileupload.jsx";
import Urlupload from "./Components/Urlupload.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/fileupload" element={<Fileupload/>}/>
       <Route path="/urlupload" element={<Urlupload/>}/>

    </Routes>
  );
}

export default App;
