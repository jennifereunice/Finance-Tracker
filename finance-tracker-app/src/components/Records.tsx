import { useState ,useEffect} from "react";
import axios from "axios";
import {useUser} from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'

export  const  Records=()=>{

    const navigate = useNavigate();

    const calculateAmount=()=>
    {
        console.log(financialrecords)
        const total=financialrecords.reduce((total,financialrecord)=>total+financialrecord.amount ,0);
        console.log("total is",total)

        document.getElementById("total").innerText=`total amount spent is ${total} `;
        
    }

    const {user}=useUser();
    const [financialrecords,setFinancialrecords]=useState([])
    
    const deleteUser=(id)=>
    {
        alert("user deleted");
        axios.delete('http://localhost:3001/deleteUser',{
            data:{id}
        })
    .then(response => 
        {
            console.log("then is excetued")
            console.log(response.data)
            setFinancialrecords((financialrecords)=>financialrecords.filter((record) => record._id !== id));
        })
    .catch(err=> {
        console.log("error occured is excetued")
        console.log(err)})

    }

useEffect(()=>
{
    
    console.log(user?.id)
    
    axios.get('http://localhost:3001/getUsers',{
        params: {userId: user?.id }, // Pass userId as a query parameter
    })
    .then(response => 
        {
            console.log(response.data)
            setFinancialrecords(response.data)
        })
    .catch(err=> console.log(err))
},[user?.id])


    return(
        
        <>
       
        <div>
            <table className="styled-table">
                <thead>
                    <tr>
                    
                        <th>
                            Description
                        </th>
                        <th>
                            Amount
                        </th>
                        <th>
                            Category
                        </th>
                        <th>
                            payment Method
                        </th>
                        <th>
                            Date
                        </th>
                        <th>
                            delete
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {financialrecords.map((financialrecord)=>
                        {
                            return(
                        
<tr key={financialrecord._id}>
<td>
        {financialrecord.description}
    </td>
    <td>
        {financialrecord.amount}
    </td>
    <td>
        {financialrecord.category}
    </td>
    <td>
        {financialrecord.payment}
    </td>
    <td>
        {financialrecord.date}
    </td>
    <td>
        {
            <button onClick={()=>deleteUser(financialrecord._id)}>delete</button>
        }
    </td>

</tr>
                            )
                        }
                        )
                    }
                </tbody>
            </table>
        </div>


        <div className="getuser-btns">
            <button onClick={(e)=>
                {
                    navigate('/');
                }
            }>Add Record
            </button>
            
            <button onClick={calculateAmount}>Total Amount
            </button>
            
        </div>
        <div id="total">
                <h5> </h5>
            </div>

        </>
    )
}
