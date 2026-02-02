import React from 'react'
import { Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Notfound from '../Pages/notfound';
import Form from '../Pages/Form/form';
import RootLayout from '../Layout/RootLayout';

const AppRoutes = () => {
  return (
  <Routes>
    <Route path='/' element={<RootLayout />}>
     <Route index element={<Home />} />
    <Route path="about" element={<About />} /> 
    <Route path="form" element={<Form/>} />
    </Route>
       <Route path="*" element={<Notfound/>} /> 
   
  </Routes>
  );
};

export default AppRoutes;
