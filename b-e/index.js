
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Contact from "./models/Contact.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// MongoDB
mongoose
  .connect("mongodb://localhost:27017/ConnectDirectory")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("Contact Directory API Running");
});

// GET all contacts
app.get("/api/contacts", async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
});

// POST new contact
app.post("/api/contacts", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json(contact);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// UPDATE contact by ID
app.put("/api/contacts/:id", async (req, res) => {
  try {
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json(updatedContact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});



// DELETE contact
app.delete("/api/contacts/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Contact deleted" });
});

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);












// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';


// ;
// import Contact from './models/Contact.js';

// const Port = 5000;

// const app = express();
// app.use(cors());
// app.use(express.json());

// mongoose.connect('mongodb://localhost:27017/ConnectDirectory')
// .then(()=>
//     console.log('Mongodb is connected')
// )
// .catch(()=>{
//     console.log(' mongodb could not be connected')
// });
// app.listen(Port, ()=>{
//     console.log('Server is connected')
// });

// app.get("/",(req,res)=>{
//     res.send('Api is running')
// });


// // Apis

// // Get

// app.get('/api/contacts', async (req, res) => {
//     try {
//         const contacts = await Contact.find();
//         res.json(contacts);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// });

// // Get by ID

// app.get ('/api/contacts/:id' , async (req, res) => {
    
//     try {
//         const contact = await Contact.findById(req.params.id);
//         if (!contact) return res.status (404).json({
//             message: 'Contact not found '});
//             res.json(contact);
//     }catch (error){
//         res.send (500).json ({
//             message:error.message
//         });
//     }
// });



// // post

// app.post('/api/contacts' , async (req,res) =>{

//     try {
//         const {name,email,phone,address} = req.body;
//         const newContact = new Contact({name,email,phone,address});
//         await newContact.save();
//         res.send("contact created successfully");
//         // res.status(201).json(newContact);
//     }catch(error){
//         res.status(400).json ({
//             message: error.message
//         });
//     }
// });


// // update a book

// app.put('/api/contacts/:id' , async (req,res) => {
//     try {
//         const updateContact = await Contact.findByIdAndUpdate(req.params.id, req.body , {
//             new : true
//         });
//         res.json(updateContact);
//     }catch (error){
//         res.status(500).json({message:error.message});
//     }
// });


// // Delete

// app.delete('/api/contacts/:id' ,async (req,res) =>{
//     try{
//         await Contact.findByIdAndDelete (req.params.id);
//         res.json({message: 'Book deleted successfully'})
//     }
//     catch (error) { 
//         res.status (500).json ({message:error.message})

//     };
// });
