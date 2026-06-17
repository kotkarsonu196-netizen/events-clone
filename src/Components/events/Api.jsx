
import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';


const Api = () => {
const[data,setData]=useState([])
    useEffect(() => {
        
        const getUsers = async() =>{
                try {
                    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
                    setData(response.data)
              console.log(response.data);
                } catch (error) {
                    console.log(error)
        }
    };
    getUsers();

},[]);

  return (
    <>
      <h1> Setting User's DATA</h1>
      {
        data.map((item)=>{
      return(
        <div key={item.id}>
            <h1 style={{color:'blue'}}>{item.username}</h1>
             <h2>{item.email}</h2>
            


        </div>


      )           
        })
      }
    </>
  )
};

export default Api;