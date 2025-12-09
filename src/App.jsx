import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import { useState } from 'react';
import Home from './pages/home/Home.jsx';
import Contact from './pages/contact/Contact';
import Detail from './pages/details/Detail';
import Favorie from './pages/favories/Favorie';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

function App() {

  return (
   <>
     <Router>
      {/* la barre de navigation */}
        <Header />
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/details/:id' element={<Detail />} />
            <Route path='/favories' element={<Favorie />} />
            <Route path='/contactez-nous' element={<Contact />} />
        </Routes>
        <Footer />
    </Router>
   </>
  )
}

export default App;
