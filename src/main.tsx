import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import Home from './Components/Home.tsx'
import MovieDetails from './Components/MovieDetails.tsx'
import './index.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/" element={<MovieDetails/>} />
    </Routes>
  </BrowserRouter>,


  </StrictMode>,
)
