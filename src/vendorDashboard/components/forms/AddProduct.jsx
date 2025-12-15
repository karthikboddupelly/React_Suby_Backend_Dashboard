import React, { useState } from 'react';
import { API_URL } from '../../data/apiPath';

const AddProduct = () => {

  const [productName, setProductName] = useState("");
  const [price , setPrice] = useState("");
  const [category , setCategory] = useState([]);
  const [bestSeller , setbestSeller] = useState(false);
  const [description , setDescription] = useState("");
  const [image , setImage] = useState(null);

  const handleCategoryChange = (event) => {
    const value = event.target.value;
    if(category.includes(value)){
      setCategory(category.filter((item)=> item !== value));
    }else{
      setCategory([...category, value])
    }
  }

  const handleBestSeller = (event) => {
    const value = event.target.value === 'true'
    setbestSeller(value)
  }

  const handleImageUpload = (event) => {
    const SelectedImage = event.target.files[0];
    setImage(SelectedImage)
  }

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const loginToken = localStorage.getItem('loginToken');
      const firmId = localStorage.getItem('firmId');

      if(!loginToken || firmId){
        console.error("User not authenticated");
      }
      const formData = new FormData();
      formData.append('productName', productName);
      formData.append('price', price);
      formData.append('description', description);

      category.forEach((value)=> {
        formData.append('category' , value)
      })
      // formData.append('bestSeller' , value)

      formData.append('image',image)

      const response = await fetch(`${API_URL}product/add-product/${firmId}`,{
        method : 'POST',
        body : formData
      });

      const data = await response.json()
      if(response.ok){
        alert("Product added successfully!!!")
        setProductName("")
        setPrice("")
        setDescription("")
        setImage(null)
        setCategory([])
      }

    } catch (error) {
      console.log(error);
      alert("failed to add product"); 
    }
  }

  return (
    <div className='firmSection'>
        <form className="tableForm" onSubmit={handleAddProduct}>
            <h2>Add Product</h2>
            <label>Product Name</label>
            <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} />
            <label>Price</label>
            <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} />
            <div className="check-inp">
              <label>Category</label>
              <div className="inputs-container">
                <div className="checkbox-container">
                  <label>Veg</label>
                  <input type="checkbox" value="veg" checked={category.includes('veg')} onChange={handleCategoryChange} />
                </div>
                <div className="checkbox-container">
                  <label>Non-Veg</label>
                  <input type="checkbox" value="non-veg" checked={category.includes('non-veg')} onChange={handleCategoryChange} />
                </div>
              </div>
            </div>


            <div className="check-inp">
              <label>BestSeller</label>
              <div className="inputs-container">
                <div className="checkbox-container">
                  <label>Yes</label>
                  <input type="radio" value="true" checked={bestSeller === true} onChange={handleBestSeller} />
                </div>
                <div className="checkbox-container">
                  <label>No</label>
                  <input type="radio" value="false" checked={bestSeller === false} onChange={handleBestSeller} />
                </div>
              </div>
            </div>
            <label>Description</label>
            <input type="text" onChange={(e) => setDescription(e.target.value)} />
            <label>Firm Image</label>
            <input type="file" onChange={handleImageUpload} />
            <div className="btnSubmit">
                <button type='submit'>Submit</button>
            </div>
        </form>
    </div>
  )
}

export default AddProduct
