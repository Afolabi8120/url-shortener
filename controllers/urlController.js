import Url from '../models/urlModel.js';
import { nanoid } from 'nanoid';
import validator from 'validator';

// API to short the url
export const shortenURL = async (req, res) => {

    try {

        const { originalUrl } = req.body;

        if(!originalUrl){
            return res.status(400).json({ message: "Please provide a url" });
        }

        if (!validator.isURL(originalUrl)) {
            return res.status(400).json({ message: "Invalid URL format" });
        }

        const shortCode = nanoid(8);
        const newUrl = new Url({ shortCode, originalUrl });

        await newUrl.save();
        
        res.status(201).json({ 
            message: "Code created successfully", 
            shortUrl: `${process.env.FRONTEND_URL}/${shortCode}` 
        });

    } catch (err) {
        res.status(400).json({ message: "Code already exists or invalid." + err.message });
    }

}

// API to redirect 
export const redirectURL = async (req, res) => {

    try {
        
        const { code } = req.params;
        console.log(code);
        const url = await Url.findOne({ shortCode: code });

        if (!url) return res.status(404).json({ message: "Code not found" });

        url.clicks++;
        await url.save();

        res.redirect(url.originalUrl);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }

}

// Show the numbers of clicks 
export const showURLClicks = async (req, res) => {

    try {
        
        const { code } = req.params;
        
        const url = await Url.findOne({ shortCode: code });

        if (!url) return res.status(404).json({ message: "Code not found" });

        res.status(200).json({ message: `URL: ${url.originalUrl}  No of Clicks: ${url.clicks}`});

    } catch (err) {
        res.status(400).json({ error: err.message });
    }

}