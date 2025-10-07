const express = require("express");
const session = require("express-session");
require("dotenv").config();
const connectDB = require("./db");

const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const cartRoutes=require("./routes/cartRoutes")
const orderRoutes=require("./routes/orderRoutes")

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use(
  session({
    secret: "supersecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);

connectDB();

app.use("/users", userRoutes);
app.use("/admin", adminRoutes);
app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);
app.use("/cart",cartRoutes)
app.use('/orders',orderRoutes)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
