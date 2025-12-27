import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Service from './components/service'
const App = () => {
  return (
    <>
    <Header/>
    <Hero/>
    <div id='service'>
      <Service/>
    </div>
    </>
  )
}

export default App