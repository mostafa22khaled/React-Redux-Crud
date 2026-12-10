import React from 'react'
import { useSelector } from 'react-redux';
import {  useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
const WithGuard = ({ children }) => {
    const navigate = useNavigate();
    const { isLoggedIn } = useSelector((state) => state.auth);
  
    useEffect(() => {
        if (!isLoggedIn) {
            navigate("/", { replace: true });
        }
    }, [ isLoggedIn, navigate]);
  return (
   children
  )
}

export default WithGuard