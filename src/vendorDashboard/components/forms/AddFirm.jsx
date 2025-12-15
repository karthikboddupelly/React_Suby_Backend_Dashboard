import React, { useState } from 'react';
import { API_URL } from '../../data/apiPath';


const AddFirm = () => {

  const [firmname , setFirmname] = useState("");
  const [area , setArea] = useState("");
  const [category , setCategory] = useState([]);
  const [region , setRegion] = useState([]);
  const [offer , setOffer] = useState("");
  const [file , setFile] = useState(null);


  const handleCategoryChange = (event) => {
    const value = event.target.value;
    if(category.includes(value)){
      setCategory(category.filter((item)=> item !== value));
    }else{
      setCategory([...category, value])
    }
  }

  const handleRegionChange = (event) => {
    const value = event.target.value;
    if(region.includes(value)){
      setRegion(region.filter((item)=> item !== value));
    }else{
      setRegion([...region, value])
    }
  }

  const handleImageUpload = (event) => {
    const SelectedImage = event.target.files[0];
    setFile(SelectedImage)
  }

  const handleFirmSubmit = async (e) => {
    e.preventDefault();
    try {
      const loginToken = localStorage.getItem('loginToken');
      if(!loginToken){
        
      }

      const formData = new FormData();
      formData.append('firmname', firmname);
      formData.append('area', area);
      formData.append('offer',offer);

      category.forEach((value)=> {
        formData.append('category' , value)
      })

      region.forEach((value) => {
        formData.append('region' , value)
      })

      formData.append('image',file)

      const response = await fetch(`${API_URL}firm/add-firm`,{
        method : 'POST',
        headers : {
          'token' : `${loginToken}`
        },
        body : formData
      });

      const data = await response.json()
      if(response.ok){
        console.log(data);
        alert("firm added successfully")
        setFirmname("")
        setArea("")
        setOffer("")
        setCategory([])
        setRegion([])
        setFile(null)
      }else if(data.message === "Vendor can have only one firm"){
        alert("Firm Exists!! Only one firm can be added");
      }else{
        alert("Failed to add firm")
      }

      const firmId = data.firmId;
      localStorage.setItem('firmId', firmId)

    } catch (error) {
      console.log(error);
      console.error("Failed to add Firm");

    }
  }

  return (
    <div className='firmSection'>
        <form className="tableForm" onSubmit={handleFirmSubmit} >
            <h2>Add Firm</h2>
            <label>FirmName</label>
            <input type="text" name='firmname' value={firmname} onChange={(e) => setFirmname(e.target.value)} />
            <label>Area</label>
            <input type="text" name='area' value={area} onChange={(e) => setArea(e.target.value)}/>

            <div className="check-inp">
              <label>Category</label>
              <div className="inputs-container">
                <div className="checkbox-container">
                  <label>Veg</label>
                  <input type="checkbox" value="veg" checked={category.includes('veg')} onChange={handleCategoryChange} />
                </div>
                <div className="checkbox-container">
                  <label>Non-Veg</label>
                  <input type="checkbox" value="non-veg"  checked={category.includes('non-veg')} onChange={handleCategoryChange} />
                </div>
              </div>
            </div>

            <div className="check-inp">
              <label>Region</label>
              <div className="inputs-container">
                <div className="checkbox-container">
                  <label>South-Indian</label>
                  <input type="checkbox" value="south-indian"  checked={region.includes('south-indian')} onChange={handleRegionChange} />
                </div>
                <div className="checkbox-container">
                  <label>North-Indian</label>
                  <input type="checkbox" value="north-indian"  checked={region.includes('north-indian')} onChange={handleRegionChange}/>
                </div>
                <div className="checkbox-container">
                  <label>Chinese</label>
                  <input type="checkbox" value="chinese" checked={region.includes('chinese')} onChange={handleRegionChange}/>
                </div>
                <div className="checkbox-container">
                  <label>Bakery</label>
                  <input type="checkbox" value="bakery" checked={region.includes('bakery')} onChange={handleRegionChange}/>
                </div>
              </div>
            </div>

            <label>Offer</label>
            <input type="text" name='offer' value={offer} onChange={(e) => setOffer(e.target.value)}/>
            <label>Firm Image</label>
            <input type="file" onChange={handleImageUpload} />
            <div className="btnSubmit">
                <button type='submit' >Submit</button>
            </div>
        </form>
    </div>
  )
}

export default AddFirm
