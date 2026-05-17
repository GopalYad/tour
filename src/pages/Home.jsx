import React from 'react'
import Navbar from '../components/NavBar'
import ImageSlider from '../components/ImageSlider'
import ShowCard from '../components/ShowCard'
import Cards from '../components/Cards'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <ImageSlider/>
        <ShowCard/>
        <Cards/>
    </div>
  )
}

export default Home