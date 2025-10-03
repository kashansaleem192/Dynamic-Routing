import { useState, useEffect } from 'react'
import axios from "axios"
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import { Link, Routes ,Route } from 'react-router-dom'
import Product from './Components/Product/Product'
import Card from './Components/Card/Card'

function App() {
  const [state, setState] = useState([])

  useEffect(() => {

    const fetchData = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products')
        console.log(response.data)
        setState(response.data)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      <Navbar />
      <h1>Fake Store</h1>
      <Routes>

        <Route path='/' element={<div className='container'>{
          state.map((item) => (<Card key={item.id} product={item} />))} </div>} />
        <Route path='/product/:id' element={<Product />} />
      </Routes>
    </>
  )
}

export default App

