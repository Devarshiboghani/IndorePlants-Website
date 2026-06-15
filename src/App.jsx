import { useState } from 'react'
import Header from './components/Header/Header'
import About from './components/About/About'
import Popular from './components/Popular/Popular'
import Review from './components/Review/Review'
import Footer from './components/Footer/Footer'

function App() {

  return (
    <>
      <Header />
      <About />
      <Popular />
      <Review />
      <Footer />
    </>     
  )
}

export default App;