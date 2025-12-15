import { useState , useEffect } from "react"
import { API_URL } from './../data/apiPath';
import React from 'react'

const AllProducts = ({showAllProductsHandler}) => {

    const [products , setProducts] = useState([]);

    const productsHandler = async() => {
        const firmId = localStorage.getItem('firmId');
        try {
            const response = await fetch(`${API_URL}product/${firmId}/products`);
            const newProductsData = await response.json();
            setProducts(newProductsData.products);
            console.log(newProductsData);

        } catch (error) {
            console.error(error);   
            alert("Failed to fetch products");
        }
        
    }
    useEffect(()=>{
            productsHandler()
            console.log('This is UseEffect');
        }, [])

    const deleteProductById = async(productId) => {
        try {
          const response = await fetch(`${API_URL}product/${productId}`, {
            method: 'DELETE'
          })

          if(response.ok){
            setProducts(products.filter(products => products._id !== productId));
            confirm("are you sure you want to delete ?");
            alert("Product Deleted Successfully!!!");
          }
        } catch (error) {
          console.error("Failed to delete product",error);
          alert("Failed to delete Product");
          
        }
    }

  return (
    <div className="table-page">
  {!products ? (
    <p>No Products Added</p>
  ) : (
    <div className="table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price</th>
            <th>Image</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr key={item._id}>
              <td>{item.productName}</td>
              <td>₹{item.price}</td>
              <td>
                <img
                  src={`${API_URL}uploads/${item.image}`}
                  alt={item.productName}
                />
              </td>
              <td>
                <button onClick={() => deleteProductById(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    )}
  </div>

  )
}

export default AllProducts
