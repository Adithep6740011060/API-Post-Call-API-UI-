"use client"
import { useEffect, useState } from "react"

export default function Home() {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=10")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <div style={{padding:"20px"}}>
      <h2>Our Products</h2>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(5,1fr)",
        gap:"20px"
      }}>

        {products.map((p:any)=>(
          <div key={p.id} style={{
            border:"1px solid #ddd",
            padding:"10px",
            borderRadius:"10px",
            textAlign:"center"
          }}>

            <img src={p.image} width="100" height="120"/>

            <p>{p.title}</p>

            <p style={{color:"blue"}}>${p.price}</p>

            <button>Add to cart</button>

          </div>
        ))}

      </div>
    </div>
  )
}