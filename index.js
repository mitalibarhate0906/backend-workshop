const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const helloRoutes = require("./routes/helloRoute");
const userRoutes = require("./routes/userRoute");
const loginRoutes = require("./routes/loginRoute");
const profileRoutes = require("./routes/profileRoute");
const app = express();
app.use(express.json());

// simple request logger
// simple request logger: use originalUrl to preserve percent-encoding
app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});


//routes 
app.use("/api", helloRoutes);
app.use("/api", userRoutes);
app.use("/api", loginRoutes);
app.use("/api", profileRoutes);

// (no debug logs)

const PORT = process.env.PORT || 5000;

// fallback for unmatched routes: return the raw request line
app.use((req, res) => {
    const line = `${req.method} ${req.originalUrl}`;
    console.log(line);
    res.status(404).json({ success: false, message: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
});