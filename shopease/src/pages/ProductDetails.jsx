import React from 'react';
import { useEffect,useState } from 'react';
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetails = () => {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        axios.get(`https://fakestoreapi.com/products/${id}`)
        .then((response)=>{
            setProduct(response.data);
            setLoading(false)
        })
        .catch((error)=>{
            console.log(error);
            setLoading(false);
        });
    },[id]);

    if(loading) return <h2>Loading.....</h2>;
    if(!product) return <h2>Product not found!</h2>
  return (
    <div className='product-details'>
        <img src={product.image} alt={product.title} />

        <div>
            <h1>{product.title}</h1>
            <h2>{product.price}</h2>
            <p>{product.description}</p>
            <p>Category: {product.category}</p>
            <p>Rating: {product.rating?.rate}</p>
            <button>Add To Cart</button>
        </div>
    </div>
  )
}

export default ProductDetails