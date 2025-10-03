import React from 'react'
import {useParams } from "react-router-dom"
import { useEffect,useState } from "react"
import axios from "axios"
import "./Product.css"



const Product = () => {
    const {id} = useParams()
    const [product ,setProduct] = useState(null)

useEffect(() => {
  const fetchProduct = async ()=>{
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
    setProduct(response.data)
  }

  fetchProduct()
 
}, [id])
if (!product) return <h2 className='loader'></h2>
  return (
    <div className='product-container' style={{ maxWidth: "600px", margin: "20px auto", textAlign: "center" }}>
      <img src={product.image} alt={product.title} style={{ width: "250px" }} />
      <h2>{product.title}</h2>
      <h3>{product.category}</h3>
      <p>{product.description}</p>
      <h2>${product.price}</h2>
    </div>
  )
}

export default Product