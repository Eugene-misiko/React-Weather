import Characters from '../Components/Characters';
import Home from '../Components/Home';
import About from '../Components/About';
import Contact from '../Components/Contact';
import Weather from '../Components/Weather';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {


  return (
    <>
       <Router>
       <Routes>
       <Route path="/" element = {<Home/>}/>
       <Route path="/about" element = {<About/>}/>
       <Route path="/contact" element = {<Contact/>}/>
       <Route path="/character" element = {<Characters/>}/>
       <Route path="/weather" element = {<Weather/>}/>
       </Routes>
       </Router>
       
    </>
  )
}

export default App
