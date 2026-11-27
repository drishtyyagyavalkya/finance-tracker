const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT=5000;

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/Finance_Tracker')
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });

    const Transaction=require("./models/transactions");



app.get('/', (req,res)=>{
    res.json({
        message:"welcome to finance tracker website"
    })
})

// GET: Fetch all transactions
app.get("/api/transactions", async(req, res) => {
    try{
        const transactions = await Transaction.find();
        res.json(transactions);
    }
    catch(error){
        res.status(500).json({
            message:"Error fetching transactions",
            error:error.message
        })
    }
});

//GET: Fetch a specific transaction by ID
app.get("/api/transactions/:id", async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.json(transaction);

    } catch (error) {
        res.status(400).json({
            message: "Error fetching transaction",
            error: error.message
        });
    }
});

//POST: Add a new transaction
app.post("/api/transactions", async(req, res) => {
    try{
        const newTransaction =new Transaction(req.body);
        const savedTransaction= await newTransaction.save();
        res.status(201).json({
            message:"Transaction added successfully",
            transaction:savedTransaction
        });  
    }
     catch(error){
        res.status(400).json({
            message:"Error adding transaction",
            error:error.message
        });
     } 
});

// PUT: Update transaction
app.put("/api/transactions/:id", async (req, res) => {
    try {
        const updatedTransaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTransaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.json({
            message: "Transaction updated successfully",
            transaction: updatedTransaction
        });

    } catch (error) {
        res.status(400).json({
            message: "Error updating transaction",
            error: error.message
        });
    }
});

// DELETE: Delete transaction
app.delete("/api/transactions/:id", async (req, res) => {
    try {
        const deletedTransaction = await Transaction.findByIdAndDelete(
            req.params.id
        );

        if (!deletedTransaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.json({
            message: "Transaction deleted successfully",
            transaction: deletedTransaction
        });

    } catch (error) {
        res.status(400).json({
            message: "Error deleting transaction",
            error: error.message
        });
    }
});

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})