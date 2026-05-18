import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js"
import tbrRoutes from "./routes/tbrRoutes.js"
import finishedRoutes from "./routes/finishedRoutes.js"
import readingRoutes from "./routes/readingRoutes.js"
import wishlistRoutes from "./routes/wishlistRoutes.js"
import favoritesRoutes from "./routes/favoritesRoutes.js"
import userRoutes from "./routes/userRoutes.js"

dotenv.config();

const app = express()

// app.use(cors())

app.use(
  cors({
    origin: "https://booktracker-livid.vercel.app",
    credentials: true,
  })
);


app.use(express.json())

//routes
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes)
app.use("/api/tbr", tbrRoutes);
app.use("/api/reading", readingRoutes);
app.use("/api/finished", finishedRoutes);

// app.use("/wishlist", wishlistRoutes);
app.use("/api/wishlist", wishlistRoutes);

app.use("/api/favorites", favoritesRoutes);



const PORT = process.env.PORT || 5000;

// DB connect
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () =>
        console.log(`Server running on port ${PORT}`)
    );
})
.catch(err => console.log(err));