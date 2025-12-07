import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Favorites from './pages/favorites';
import Home from './pages/Home';

import { MovieProvider } from './context/MovieContext';

import NavBar from './components/NavBar';

function App() {





  return (
    <BrowserRouter>
      <MovieProvider>
        <NavBar />
        <main className='main-content'>
          <Routes>
            <Route path = "/" element = {<Home/>}/>
            <Route path = "/Favorites" element = {<Favorites/>}/>
          </Routes>
        </main>
        <footer className="app-footer">Made By Abhi pandey</footer>
      </MovieProvider>
    </BrowserRouter>
  );
}



export default App
