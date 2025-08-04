const mongoose = require("mongoose");
try {
  mongoose.connect("mongodb+srv://backendDatabase:backendDatabase@cluster0.r8kjkj6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/Ecommerce", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
  });
  console.log("Database Connected Successfully");
} catch (err) {
  console.log("Database Not Connected");
}
