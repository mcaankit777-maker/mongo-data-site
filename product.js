import express from 'express';
import mongoose from 'mongoose';

const app=express();

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/ProductDb')
.then(()=>console.log('DataBase Connected Successfully'))
.catch(error=>console.log('Database Not Connected'));

const productSchema=new mongoose.Schema({
    name:String,
    price:Number,
    category:String
});

const Product=mongoose.model('Product',productSchema);


// get user

app.get('/product',async(req,res)=>{
    try {
        const products=await Product.find();
        res.json(products);
    } catch (error) {
        res.status(200).json({message:'Unable to Show Product'});
    }
});

// post user

app.post('/product',async(req,res)=>{
    try {
        const {name,price,category}=req.body;
        const newProduct=new Product({name,price,category});
        await newProduct.save();
        res.status(201).json({message:'Product Created Successfully',product:newProduct});
    } catch (error) {
        res.status(240).json({message:'Unable to Create Product'});
    }
});


// put user

app.put('/product/:id',async(req,res)=>{
    try {
        const {name,price,category}=req.body;
        const updateProduct=await Product.findByIdAndUpdate(
            req.params.id,
            {name,price,category},
            {new:true}
        );

        res.status(301).json({message:'Product Updated Successfully'});
    } catch (error) {
        res.status(304).json({message:'Product Not Updated'})
    }
});

// delete user

app.delete('/product/:id',async(req,res)=>{
    try {
        const deleteProduct=await Product.findByIdAndDelete(req.params.id);
        res.status(400).json({message:'Product Deleted Successfully'})
    } catch (error) {
        res.status(404).json({message:'Product Not Deleted'})
    }
});






app.listen(4646,()=>{
    console.log('Server running at http://127.0.0.1:4646')
});

