// import React from 'react'
import { useState } from "react";
import axios from "axios"; 
import { useNavigate } from 'react-router-dom'

import {useUser} from '@clerk/clerk-react'
export  const  Dashboard=()=>{
const navigate = useNavigate();


const {user}=useUser();

const [description,setDescription]=useState("");
const [amount,setAmount]=useState("");
const [category,setCategory]=useState("");
const [payment,setPayment]=useState("");

const gotoRecords=()=>{
    navigate('/getUsers'); 
}

const handleSubmit=async (e:React.FormEvent<HTMLFormElement>)=>
{
    
e.preventDefault();

const newRecord={
    userId:user?.id,
    date:new Date(),
    description:description,
    amount:parseFloat(amount),
    category:category,
    payment:payment,
}
console.log("Form submitted");
try {
    // Send POST request to backend API (update the URL as per your endpoint)
    console.log("entered try")
    const response = await axios.post("http://localhost:3001/", newRecord);
    console.log("Record added:", response.data);

    // Reset form fields
    setDescription("");
    setAmount("");
    setCategory("");
    setPayment("");
  } catch (error) {
    alert("please login")
    console.error("Error adding record:", error);
  }

}

return <>
<h2>Hello {user?.fullName} welcome!!</h2>
<div className="form-container">
    <br>
    </br>
    <form onSubmit={handleSubmit}>
        <div className="form-field">
            <label >description:</label>
        <input type="text" required 
        value={description} onChange={(e)=>
            {
                setDescription(e.target.value)
            }
        }
        ></input>
        </div>
            <div className="form-field">
            <label >amount:</label>
            <input type="number" required value={amount} onChange={(e)=>
            {
                setAmount(e.target.value)
            }
        }></input>
            </div>
            <div className="form-field">
            <label >category:</label>
            <select required value={category} onChange={(e)=>
            {
                setCategory(e.target.value)
            }
        }>
            <option value="">select option</option>
            <option value="Food">Food</option>
            <option value="Rent">Rent</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Salary">Salary</option>
            <option value="Others">Others</option>
        </select>
        </div>
        <div className="form-field">
            <label >payment:</label>
        <select required value={payment} onChange={(e)=>
            {
                setPayment(e.target.value)
            }
        }>
            <option value="">select option</option>
            <option value="credit-card">credit-card</option>
            <option value="Cash">Cash</option>
            
            <option value="Bank Transfer">Bank Transfer</option>

            <option value="Others">Others</option>
        </select>
        </div>
        <div className="record-btns">
        <button type="submit">Add  record</button>
    
        <button onClick={gotoRecords}>
            
            Check record</button>
        </div>
        
    </form>
</div>
</>
}