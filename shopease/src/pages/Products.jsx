import React from 'react';
import { useEffect, useState } from 'react';
import axios from "axios";
import { Link } from "react-router-dom"

const Products = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setselectedCategory] = useState("all");
    const [searchTerm, setsearchTerm] = useState("");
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

        // Fetch categories
        axios.get("https://fakestoreapi.com/products/categories")
        .then((response)=>{
            setCategories(response.data);
        })
        .catch((error)=>console.log(error));
    },[]);

    //search and category filtering
    const filterProducts = products.filter((product)=>{
        const matchesCategory = 
        selectedCategory === "all" ||
        product.category === selectedCategory;

        const matchesSearch  = 
        product.title.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch ;
    })
    

    if(loading){
        return <h2>Loading products...</h2>;
    }
  return (
    <div>
        <h1>Our Products</h1>

        {/* Search bar */}
        <div className="search-container">
            <input type="text"
            placeholder='Search products...'
            value={searchTerm}
            onChange={(e)=>setsearchTerm(e.target.value)} 
            />
        </div>
        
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
            {filterProducts.length>0?(
            filterProducts.map((product)=>(
                <div className="product-card" key={product.id}>

                    <img src={product.image} alt={product.title} />

                    <h3>{product.title}</h3>
                    <p>{product.price}</p>
                
                    <Link to={`/products/${product.id}`}>
                    View Details
                    </Link>
                </div>
            ))
        ):(
            <h2>No products found!</h2>
        )}
        </div>
    </div>
  )
}

export default Products