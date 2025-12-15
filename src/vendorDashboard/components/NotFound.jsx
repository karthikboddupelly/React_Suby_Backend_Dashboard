import React from 'react'
import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();
  return (
    <div className="error-section">
        <h1 className="error-code">404</h1>
        <p className="error-text">Page Not Found</p>
        <button className="error-btn" onClick={() => navigate("/")}>
            Go Home
        </button>
    </div>
  )
}

export default NotFound
