const moongoose = require('mongoose');
const transactionSchema = new moongoose.Schema({
    type:{
        type:String,
        required:true,
        enum:["income","expense"]
    },
    amount:{
        type:Number,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    description:{
        type:String,
        default:""
    },
    date:{
        type:Date,
        default:Date.now
    }
});

module.exports=moongoose.model("Transaction",transactionSchema);