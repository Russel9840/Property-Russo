import React from 'react'
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Password from "./components/password.jsx";
import { Toaster } from 'sonner';

export default function App() {
  
  return  (
   <BrowserRouter>
   <Toaster />
   <AppRoutes />
   </BrowserRouter>
  )
}

