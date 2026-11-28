const express=require('express');
const router= express.Router();
const ownerModel=require('../models/owner-model');

router.get('/',function(req,res){
    res.send("hey");
})
console.log(process.env.NODE_ENV);
router.post('/create',function(req,res){
    res.send('hey its working');
})
module.exports= router;




