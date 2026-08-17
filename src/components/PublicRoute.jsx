import React from 'react'
import { Navigate } from 'react-router-dom';

function PublicRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  
  // If already logged in, redirect to home
  if (isLoggedIn) {
    return <Navigate to="/home" replace />
  }

  return children;
}

export default PublicRoute
