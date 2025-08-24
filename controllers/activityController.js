const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

exports.getRecentActivities = async (req, res) => {
  try {
    const recentAppointments = await Appointment.find({})
      .sort({ date: -1 })
      .limit(10)
      .populate('patient');
    const recentActivities = await Promise.all(recentAppointments.map(async (a) => {
      let doctorName = a.doctor;
      if (a.doctor && typeof a.doctor === 'object' && a.doctor._id) {
        const doc = await Doctor.findById(a.doctor);
        doctorName = doc ? doc.name : '';
      }
      const patientName = a.patient ? `${a.patient.firstName} ${a.patient.lastName}` : '';
      const avatar = '';
      const type = a.type || 'Appointment';
      const action = a.notes || 'Appointment scheduled';
      const time = a.date ? a.date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
      return {
        id: a._id,
        patient: patientName,
        avatar,
        type,
        action,
        doctor: doctorName,
        time
      };
    }));
    res.json({ recentActivities });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
