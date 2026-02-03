const mongoose = require('mongoose');


const productSchema= mongoose.Schema({
    fullname:String,
    email:String,
    password:String,
    cart:{
        type:Array,
        default:[]
    },
    isadmin:Boolean,
    order:{
        type:Array,
        default:[]
    },
    contact:Number,
    pictures:String
});

module.exports= mongoose.model('product', productSchema);










