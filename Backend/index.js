const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");        
const transactionRoutes = require("./routes/transactionRoutes"); 

const app= express();
app.use(express.json());
const cors = require("cors");
app.use(cors({
  origin: "http://localhost:3000", 
  credentials: true
}));
mongoose.connect("mongodb://localhost:27017/Bank").then(() => console.log("Connecté à MongoDB"))
  .catch(err => console.error("Erreur connexion MongoDB :", err));

app.use("/api/utilisateurs", userRoutes);
app.use("/api/auth", authRoutes);                
app.use("/api/transactions", transactionRoutes);
app.use("/uploads", express.static("uploads"));


const PORT = 5000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));