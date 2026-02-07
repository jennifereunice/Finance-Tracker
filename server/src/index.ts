// path:23sxsJAXRbc4hiW0
import express,{Express,Request,Response} from "express"

import mongoose from "mongoose"
import FinancialRecordModel from "./schema/financial-record-schema";
// import cors from "cors";

const app:Express= express();

const port=process.env.PORT || 3001;
import cors from "cors";
app.use(express.json());
app.use(cors());

const mongoURI:string="mongodb+srv://jennifereunicemarumudi:23sxsJAXRbc4hiW0@finance-tracker.lpsny.mongodb.net/";

mongoose.connect(mongoURI).then(()=>
{
    console.log("connected to database")
}).catch((err)=>
{
    console.log("failed to connect")
})


app.post("/",async (req:Request,res:Response)=>
{

    try {
        console.log("Request body:", req.body); // Log incoming data
        const newRecordBody = req.body;
        const newRecord = new FinancialRecordModel(newRecordBody);
        const savedRecord = await newRecord.save();
        res.status(200).send(savedRecord); // Return saved record to client
      } catch (error) {
        console.error("Error saving record:", error);
        // Log the error
        res.status(500).send({ error: 'Failed to save the record' }); // Send error message
      }

    // const newrecordbody=req.body;
    // const newrecord=new FinancialRecordModel(newrecordbody);
    // const savedrecord=newrecord.save();
    // res.status(500).send(savedrecord);
})


app.delete("/deleteUser",async(req:Request,res:Response)=>
{
const {id}=req.body;

if (!id) {
    res.status(400).send({ status: "error", message: "ID is required" });
  }

try{
    
   const result=await FinancialRecordModel.deleteOne({_id:id})
   if (result.deletedCount === 0){
    console.log("not deleted")
   }
   console.log("deleted")
   
}
catch(error){
    console.log(error)
}
})



app.get('/getUsers',(req:Request,res:Response)=>{
    const { userId } = req.query;
    if (!userId) {
        console.log("user id is required")
    }
    FinancialRecordModel.find({userId}).then(financialrecords=>res.json(financialrecords))
    .catch(err=> res.json(err))

})


app.listen(port,()=>
{
    console.log("server is running on port ${port}")
})
