import axios from "axios"
import { useEffect,useState } from "react"
let Fetch=()=>{
    let [images,setImages]=useState([])
    let [products,setProduct]=useState([])
    let [changeImage,setChangeImage]=useState("")
    let [changeProduct,setChangeProduct]=useState("")
    let searchImages=(e)=>{
        setChangeImage(e.target.value)
    }
    let searchProducts=(e)=>{
        setChangeProduct(e.target.value)
    }
    useEffect(()=>{
        fetch("https://fakestoreapi.com/products").then(res=>res.json()).then(data=>setProduct(data)).catch(err=>console.log(err))
       axios.get(`https://pixabay.com/api/?key=52958028-2810a802d551c5d5842061245&q=${changeImage}&image_type=photo&pretty=true`)
       .then(res=>setImages(res.data.hits)).catch(err=>console.log(err))
    },[changeImage])
    // console.log(images);
    
    return(
        <>
  <div className="container">
    <h1 className="heading">Heyy</h1>

    <div className="section">
      <input
        type="text"
        placeholder="Search your api"
        onChange={searchProducts}
        className="input-box"
      />
      <div className="product-grid">
        {products
          .filter((p) =>
            p.title.toLowerCase().includes(changeProduct.toLowerCase())
          )
          .map((res) => (
            <div className="product-item" key={res.id}>
              {res.title}
            </div>
          ))}
      </div>
    </div>

    <div className="section">
      <input
        type="text"
        placeholder="Search images"
        onChange={searchImages}
        className="input-box"
      />
      <div className="image-grid">
        {images.map((res) => (
          <img
            src={res.webformatURL}
            alt=""
            key={res.id}
            className="image-item"
          />
        ))}
      </div>
    </div>
  </div>
</>

    )
}

export default Fetch