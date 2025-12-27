import React from 'react'
import Header from './components/header'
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