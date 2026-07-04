const form = document.getElementById('booking-form');
const message = document.getElementById('form-message');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const service = document.getElementById('service').value;
    const name = document.getElementById('name').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!service || !name || !date || !time) {
      message.textContent = 'Please complete every field before confirming your booking.';
      return;
    }

    message.textContent = `${name}, your ${service.toLowerCase()} for ${date} at ${time} has been received. We will confirm it shortly.`;
    form.reset();
  });
}
