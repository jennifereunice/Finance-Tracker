"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// path:23sxsJAXRbc4hiW0
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const financial_record_schema_1 = __importDefault(require("./schema/financial-record-schema"));
// import cors from "cors";
const app = (0, express_1.default)();
const port = process.env.PORT || 3001;
const cors_1 = __importDefault(require("cors"));
app.use(express_1.default.json());
app.use((0, cors_1.default)());
const mongoURI = "mongodb+srv://jennifereunicemarumudi:23sxsJAXRbc4hiW0@finance-tracker.lpsny.mongodb.net/";
mongoose_1.default.connect(mongoURI).then(() => {
    console.log("connected to database");
}).catch((err) => {
    console.log("failed to connect");
});
app.post("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log("Request body:", req.body); // Log incoming data
        const newRecordBody = req.body;
        const newRecord = new financial_record_schema_1.default(newRecordBody);
        const savedRecord = yield newRecord.save();
        res.status(200).send(savedRecord); // Return saved record to client
    }
    catch (error) {
        console.error("Error saving record:", error); // Log the error
        res.status(500).send({ error: 'Failed to save the record' }); // Send error message
    }
    // const newrecordbody=req.body;
    // const newrecord=new FinancialRecordModel(newrecordbody);
    // const savedrecord=newrecord.save();
    // res.status(500).send(savedrecord);
}));
app.delete("/deleteUser", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.body;
    if (!id) {
        res.status(400).send({ status: "error", message: "ID is required" });
    }
    try {
        const result = yield financial_record_schema_1.default.deleteOne({ _id: id });
        if (result.deletedCount === 0) {
            console.log("not deleted");
        }
        console.log("deleted");
    }
    catch (error) {
        console.log(error);
    }
}));
app.get('/getUsers', (req, res) => {
    const { userId } = req.query;
    if (!userId) {
        console.log("user id is required");
    }
    financial_record_schema_1.default.find({ userId }).then(financialrecords => res.json(financialrecords))
        .catch(err => res.json(err));
});
app.listen(port, () => {
    console.log("server is running on port ${port}");
});
