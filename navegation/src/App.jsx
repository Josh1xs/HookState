import {BrowserRouter as Router, Routes, Route} 
from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Nav from './components/Nav'  


function App() {

  return (
    <>
    <Router>
    <Nav/>
      <Routes>
      <Route  path= "/" element={<Home />}  />
      <Route path="/about" element={<About />} />
            </Routes>
    </Router>
    </>
  )
}

export default App
