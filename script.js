document.getElementById('reservationForm').addEventListener('submit', function(e){
  e.preventDefault();

  const service = document.getElementById('service').value;
  const staff = document.getElementById('staff').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;

  if(!service || !staff || !date || !time || !name || !phone){
    alert("Please fill all fields!");
    return;
  }

  // حفظ الحجز في LocalStorage
  let reservations = JSON.parse(localStorage.getItem('bbcReservations')) || [];
  const newReservation = { service, staff, date, time, name, phone };

  // منع التكرار
  if(reservations.some(r => r.service===service && r.date===date && r.time===time)){
    alert("This slot is already booked!");
    return;
  }

  reservations.push(newReservation);
  localStorage.setItem('bbcReservations', JSON.stringify(reservations));

  // إنشاء رابط WhatsApp
  const adminNumber = "212696880872"; // <-- عوض هاد الرقم برقمك بالصيغة الدولية (بدون +)
  const message = `New Reservation!\nService: ${service}\nStaff: ${staff}\nDate: ${date}\nTime: ${time}\nName: ${name}\nPhone: ${phone}`;
  const whatsappURL = `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`;

  // فتح WhatsApp
  window.open(whatsappURL, "_blank");

  alert("Reservation Confirmed!");
  this.reset();
});