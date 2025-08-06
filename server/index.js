const express=require('express')
const { connectToMongoDB } = require("./connect");
const cors = require('cors');
const app=express()
app.use(express.json());
app.use(cors());
require('dotenv').config();
const PORT=3000

connectToMongoDB('mongodb+srv://asmatzahra:asmat51214@cluster0.z7joqdt.mongodb.net/event_regSystem?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server started at PORT: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.use('/api/auth', require('./routes/authRoutes'));
  app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/registrations', require('./routes/registrationRoutes'));


// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });