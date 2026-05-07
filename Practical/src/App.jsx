import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import About from './Components/About.jsx'
import Contact from './Components/Contact.jsx'
import Home from './Components/Home.jsx'
import UserInput from './Components/UserInput.jsx'

// const Home = () => <h1>Home Page</h1>
// const About = () => <h1>About Page</h1>
// const Contact = () => <h1>Contact Page</h1>
// const Form = ()=> <h1>Form Handaling Live input update</h1>

const App = () => {
  return (
    <>
    <BrowserRouter>

      <nav>
        <Link to="/">Home</Link> <br />
        <Link to="/about">About</Link> <br />
        <Link to="/contact">Contact</Link> <br />
        <Link to="/UserInput">UserInput</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/UserInput" element={<UserInput />} />
      </Routes>

    </BrowserRouter>
    </>
  )
}

export default App