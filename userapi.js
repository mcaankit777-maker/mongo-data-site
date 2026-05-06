
import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/mydb')
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(err));

// Define User schema & model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model('User', userSchema);




// get user

app.get('/users',async(req,res)=>{
    try {
        const users=await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({message:'User Not Showing'})
    }
})

// post user


app.post('/users',async(req,res)=>{
    try {
        const {name,email,age}=req.body;
        const newUser=new User({name,email,age});
        await newUser.save();
        res.status(201).json({message:'User Created',user:newUser});
    } catch (error) {
        res.status(400).json({message:'User Not Created'});
    }
});

app.get('/users/age/:min',async(req,res)=>{
    try {
        const minAge = parseInt(req.params.min, 10);
  const users = await User.find({ age: { $gt: minAge } });
  res.json(users)
    } catch (error) {
     res.json('Not the Required Age')   
    }
})

// put user

app.put('/users/:id',async(req,res)=>{
    try {
        const {name,email,age}=req.body;
        const updateUser=await User.findByIdAndUpdate(
            req.params.id,
            {name,email,age},
            {new : true}
        );
        res.status(504).json({message:'User Updated'});
    } catch (error) {
        res.status(404).json({message:'User Not Updated'});
    }
});


// delete user

app.delete('/users/:id',async(req,res)=>{
    try {
        const delUser=await User.findByIdAndDelete(req.params.id);
        res.status(303).json({message:"User Deleted"});
    } catch (error) {
        res.status(305).json({message:"User Not Deleted"});
    }
});



// Start server on port 3000
app.listen(3090, () => {
  console.log('Server running at http://127.0.0.1:3090');
});
