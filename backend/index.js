import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";

import userRoutes from "./routes/user.route.js";
import companyRoutes from "./routes/comapny.route.js";
import jobRoutes from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js"

dotenv.config();
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true
};
app.use(cors(corsOptions));

// api routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/company", companyRoutes);
app.use("/api/v1/job", jobRoutes);
app.use("/api/v1/application", applicationRoute);

const PORT = process.env.PORT || 3000;

// connect DB first, then start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Server running at port ${PORT}`);
    });
});
