import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'

const Home = () => {
  return (
    <main className='min-h-screen '>
        <Header  />
        <Hero/>
        <Footer/>
    </main>
  )
}

export default Home