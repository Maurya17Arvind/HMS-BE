// Analytics Controller
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const Medication = require('../models/Medication');

exports.getAnalytics = async (req, res) => {
    // Hospital Status (dummy data, can be made dynamic)
    const hospitalStatus = {
      bedOccupancy: 85, // %
      staffOnDuty: {
        current: 124,
        total: 140,
        percent: Math.round((124/140)*100)
      },
      equipmentStatus: 'All Systems',
      equipmentPercent: 100
    };
    // Stats Cards
    const totalPatients = await Patient.countDocuments();
    const activeDoctors = await Doctor.countDocuments({ status: 'Available' });
    const today = new Date();
    today.setHours(0,0,0,0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const todaysAppointments = await Appointment.countDocuments({ date: { $gte: today, $lt: tomorrow } });
    // Emergency cases: appointments with department Emergency today
    const emergencyCases = await Appointment.countDocuments({ date: { $gte: today, $lt: tomorrow }, department: /emergency/i });

    // Example changes (dummy, can be made dynamic)
    const statsCards = [
      {
        title: 'Total Patients',
        value: totalPatients,
        change: '+12% from last month',
        trend: 'up'
      },
      {
        title: 'Active Doctors',
        value: activeDoctors,
        change: '+3 new this week',
        trend: 'up'
      },
      {
        title: "Today's Appointments",
        value: todaysAppointments,
        change: '23 completed',
        trend: 'neutral'
      },
      {
        title: 'Emergency Cases',
        value: emergencyCases,
        change: '-2 from yesterday',
        trend: 'down'
      }
    ];
  try {
    // Monthly patients, appointments, revenue
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    const currentYear = now.getFullYear();
    let monthlyPatients = [];
    for (let i = 0; i < 6; i++) {
      const monthIdx = now.getMonth() - i;
      const month = months[(monthIdx + 12) % 12];
      const start = new Date(currentYear, (monthIdx + 12) % 12, 1);
      const end = new Date(currentYear, (monthIdx + 13) % 12, 1);
      const patients = await Patient.countDocuments({ createdAt: { $gte: start, $lt: end } });
      const appointments = await Appointment.countDocuments({ date: { $gte: start, $lt: end } });
      // Revenue: sum of appointment fees (if available), else count * avg fee
      let revenue = 0;
      const appts = await Appointment.find({ date: { $gte: start, $lt: end } });
      if (appts.length && appts[0].fee) {
        revenue = appts.reduce((sum, a) => sum + (a.fee || 0), 0);
      } else {
        revenue = appointments * 1000; // fallback average fee
      }
      monthlyPatients.unshift({ month, patients, appointments, revenue });
    }

    // Department data
    const departments = await Doctor.distinct('department');
    let departmentData = [];
    let totalDeptPatients = 0;
    for (const dept of departments) {
      const doctors = await Doctor.find({ department: dept });
      const doctorIds = doctors.map(d => d._id);
      const patients = await Appointment.countDocuments({ doctor: { $in: doctorIds } });
      totalDeptPatients += patients;
      departmentData.push({ name: dept, value: 0, patients, color: '#'+Math.floor(Math.random()*16777215).toString(16) });
    }
    // Calculate percentage value
    departmentData = departmentData.map(d => ({ ...d, value: totalDeptPatients ? Math.round((d.patients/totalDeptPatients)*100) : 0 }));

    // Patient satisfaction (dummy: average rating from appointments if available)
    let patientSatisfaction = [];
    for (let i = 0; i < 6; i++) {
      const monthIdx = now.getMonth() - i;
      const month = months[(monthIdx + 12) % 12];
      const start = new Date(currentYear, (monthIdx + 12) % 12, 1);
      const end = new Date(currentYear, (monthIdx + 13) % 12, 1);
      const appts = await Appointment.find({ date: { $gte: start, $lt: end } });
      let avg = 0;
      if (appts.length && appts[0].rating) {
        avg = appts.reduce((sum, a) => sum + (a.rating || 0), 0) / appts.length;
      } else {
        avg = 4.5; // fallback
      }
      patientSatisfaction.unshift({ month, satisfaction: Math.round(avg * 100) / 100 });
    }

    // KPIs
    const totalRevenue = monthlyPatients.reduce((sum, m) => sum + m.revenue, 0);
    const patientSatisfactionAvg = patientSatisfaction.reduce((sum, m) => sum + m.satisfaction, 0) / patientSatisfaction.length;
    // Avg wait time: dummy (difference between appointment time and createdAt if available)
    let avgWaitTime = 18;
    // Bed occupancy: dummy (could be calculated from patient admissions if available)
    let bedOccupancy = 85;

    const kpis = {
      totalRevenue,
      patientSatisfaction: Math.round(patientSatisfactionAvg * 100) / 100,
      avgWaitTime,
      bedOccupancy
    };

    res.json({
      monthlyPatients,
      departmentData,
      patientSatisfaction,
      kpis,
      statsCards,
      hospitalStatus
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
