const express = require('express');
const app = express();
const cors = require('cors'); // Added CORS middleware
const activityRoutes = require('./routes/activityRoutes');
const PORT = 3000;
const connectDB = require('./config/db');
const patientRoutes = require('./routes/patientRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const medicationRoutes = require('./routes/medicationRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

require('dotenv').config();

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/activities', activityRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/medications', medicationRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/', (req, res) => {
  res.send('Hospital Management System API');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
