import React from 'react';
import { useEffect, useState } from 'react';
import axios from "axios";
import { Link } from "react-router-dom"

const Products = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setselectedCategory] = useState("all");
    const [loading, setLoading] = useState(true);

    //Fetch all products and categories
    useEffect(()=>{
        axios.get("https://fakestoreapi.com/products")
        .then((response)=>{
            setProducts(response.data);
            setLoading(false);
        })
        .catch((error)=>{
            console.log(error);
            setLoading(false);
        });

        axios.get("https://fakestoreapi.com/products/categories")
        .then((response)=>{
            setCategories(response.data);
        })
        .catch((error)=>console.log(error));
    },[]);

    //Filter products
    const filterProducts = 
    selectedCategory === "all"
    ? products
    : products.filter(
        (product) => product.category === selectedCategory
    );

    if(loading){
        return <h2>Loading products...</h2>;
    }
  return (
    <div>
        <h1>Our Products</h1>
        
        {/* Category Buttons */}
        <div className='categories'>
            <button onClick={() => setselectedCategory("all")}>
                All
            </button>

            {categories.map((category) => (
                    <button
                    key={category}
                    onClick={()=>setselectedCategory(category)}
                    >
                        {category}
                    </button>
            ))}
        </div>

            {/* Products */}
        <div className="products-container">
            {filterProducts.map((product)=>(
                <div className="product-card" key={product.id}>

                    <img src={product.image} alt={product.title} width="150" />

                    <h3>{product.title}</h3>
                    <p>{product.price}</p>
                
                    <Link to={`/products/${product.id}`}>
                    View Details
                    </Link>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Products