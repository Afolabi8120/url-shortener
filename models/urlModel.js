import mongoose from 'mongoose';

// Schema
const urlSchema = new mongoose.Schema({
  shortCode: { 
    type: String, 
    unique: true 
    },
  originalUrl: String,
  clicks: { 
    type: Number, 
    default: 0 
    },
},
{
    timestamps: true
});

const Url = mongoose.model("Url", urlSchema);

export default Url;
