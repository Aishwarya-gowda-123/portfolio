import React, { Component } from 'react'
import Contact from './Components/Contact'
import Home from './Components/Home'
import Projects from './Components/Projects'
import Skills from './Components/Skills'
import About from './components/About'
import Navbar from './Components/Navbar'
import "./App.css";

export default class App extends Component {
  render() {
    return (
      <div>
        <Navbar></Navbar>
        <Home></Home>
       <About></About>
       <Skills></Skills>
        <Projects></Projects>
        <Contact></Contact>
        
      </div>
    )
  }
}
