const mongoose = require('mongoose');

mongoose.connect("mongoodb://127.0.0.1:27017/scatch");

const userSchema= mongoose.Schema({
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

module.exports= mongoose.model('user', userSchema);






