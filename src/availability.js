// Check available appointment slots for a given doctor and date
function getAvailableSlots(doctorSchedule, bookedSlots) {
  return doctorSchedule.filter(slot => !bookedSlots.includes(slot));
}

module.exports = { getAvailableSlots };
