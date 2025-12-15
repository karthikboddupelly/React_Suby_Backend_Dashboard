import React from 'react'
import NavBar from '../components/NavBar'
import SideBar from '../components/SideBar'
import Login from '../components/forms/Login'
import Register from '../components/forms/Register'
import AddFirm from '../components/forms/AddFirm'
import AddProduct from '../components/forms/AddProduct'
import { useState , useEffect } from 'react'
import Welcome from '../components/Welcome'
import AllProducts from '../components/AllProducts'

const LandingPage = () => {

  const [showLogin , setshowLogin] =  useState(false);
  const [showRegister , setshowRegister] = useState(false)
  const [showFirm , setshowFirm] = useState(false);
  const [showProduct , setshowProduct] = useState(false);
  const [showWelcome , setshowWelcome] = useState(false);
  const [showAllProducts , setShowAllProducts] = useState(false);
  const [showLogOut , setshowLogOut] = useState(false);
  const [showFirmTitle , setshowFirmTitle] = useState(true)

  useEffect(()=> {
    const loginToken = localStorage.getItem('loginToken');
    if(loginToken){
      setshowLogOut(true)
    }
  } , [])

  useEffect(() => {
    const firmName = localStorage.getItem('firmName');
    if(firmName){
      setshowFirmTitle(false)
    }
  }, [])

  const logOutHandler = () => {
    confirm("Are you sure you want to logout ?")
    localStorage.removeItem("loginToken");
    localStorage.removeItem("firmId");
    localStorage.removeItem("firmName");
    setshowLogOut(false);
    setshowFirmTitle(true)
  }

  const showLoginHandler = () =>{
    setshowLogin(true);
    setshowRegister(false);
    setshowFirm(false);
    setshowProduct(false);
    setshowWelcome(false);
    setShowAllProducts(false);
  }

  const showRegisterHandler = () => {
    setshowRegister(true);
    setshowLogin(false);
    setshowFirm(false);
    setshowProduct(false);
    setshowWelcome(false);
    setShowAllProducts(false);
  }

  const showFirmHandler = () => {
    if(showLogOut){
      setshowRegister(false);
      setshowLogin(false);
      setshowFirm(true);
      setshowProduct(false);
      setshowWelcome(false);
      setShowAllProducts(false);
    }else{
      alert("Please Login!!!");
      setshowLogin(true);
      setshowRegister(false);
    }
    
  }

  const showProductHandler = () => {
    if(showLogOut){
    setshowProduct(true);
    setshowRegister(false);
    setshowLogin(false);
    setshowFirm(false);
    setshowWelcome(false);
    setShowAllProducts(false);
    }else{
      alert("Please Login!!!");
      setshowLogin(true);
      setshowRegister(false);
    }
  }

  const showWelcomeHandler = () =>{
    setshowLogin(false);
    setshowRegister(false);
    setshowFirm(false);
    setshowProduct(false);
    setshowWelcome(true);
    setShowAllProducts(false);
  }

  const showAllProductsHandler = () =>{
    if(showLogOut){
    setshowLogin(false);
    setshowRegister(false);
    setshowFirm(false);
    setshowProduct(false);
    setshowWelcome(false);
    setShowAllProducts(true);
    }else{
      alert("Please Login!!!");
      setshowLogin(true);
      setshowRegister(false);
    }
  }

  return (
    <>
        <section className="landingSection">
            <NavBar  showLoginHandler = {showLoginHandler} showRegisterHandler = {showRegisterHandler}
            showLogOut = {showLogOut}
            logOutHandler = {logOutHandler}
            />
            <section className="collectionSection">
              <SideBar showFirmHandler={showFirmHandler} showProductHandler={showProductHandler} showAllProductsHandler={showAllProductsHandler}
              showFirmTitle = {showFirmTitle}
              />
              {showLogin && <Login  showWelcomeHandler={showWelcomeHandler}/>}
              {showRegister && <Register showLoginHandler={showLoginHandler} />}
              {showFirm && showLogOut && <AddFirm /> }
              {showProduct && showLogOut && <AddProduct />}
              {showWelcome && <Welcome />}
              {showAllProducts && showLogOut && <AllProducts /> }
            </section>
        </section>
    </>
  )
}

export default LandingPage
