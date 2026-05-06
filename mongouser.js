import express from 'express';

import mongoose from 'mongoose';



mongoose.connect("mongodb://127.0.0.1:27017/ankitdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


const app=express();

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

const User = mongoose.model("User", userSchema);

// get user

app.get('/users',async(req,res)=>{
    try {
        const users=await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({message:'User Not Showing'})
    }
})



// create

const newUser = new User({ name: "Ankush Sharma", email: "ankushsharma@example.com", age: 29 });
newUser.save().then(() => console.log("User saved"));
 
// read


User.find().then(users => console.log(users));

// update

User.updateOne({name: "Rahul Updated"}, {age: 23})
.then(() => console.log("User updated"));
 

// delete

User.deleteOne({name: "Rahul"})
.then(() => console.log("User deleted"));


app.listen(3434,()=>{
    console.log('Server running at http://127.0.0.1:3434');
})