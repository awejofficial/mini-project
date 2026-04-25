require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const contactRoutes = require('./routes/contactRoutes');
app.use('/api/contact', contactRoutes);


const voterRoutes = require('./routes/voterRoutes'); // Adjust path as needed

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(express.json()); 

app.get('/', (req, res) => {
    res.send("Voting API is running...");
});

app.use('/api/voters', voterRoutes);

mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log("✅ DB connected!");
    app.listen(PORT, () => {
        console.log(`🚀 App running on http://localhost:${PORT}`);
    });
})
.catch((err) => {
    console.error("❌ DB connection failed:", err);
});
