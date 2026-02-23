import './App.css'
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./Component/Food/NavBar";
import Veg from "./Component/Food/Veg";
import Nonveg from "./Component/Food/Nonveg";
import Sweet from "./Component/Food/Sweet";


export default function App() {
  
    
  return(

    <div>
      <>
      <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/sweet" element={<Sweet />} />
      </Routes>
    </BrowserRouter>
    </>
</div> 
)}
