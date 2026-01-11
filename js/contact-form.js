// Contact form handler
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, email, message }),
        });

        const data = await response.json();

        if (response.ok) {
          formMessage.classList.add('success');
          formMessage.textContent = 'Message sent successfully! Check your email for confirmation.';
          contactForm.reset();
        } else {
          formMessage.classList.add('error');
          formMessage.textContent = data.error || 'Failed to send message. Please try again.';
        }
      } catch (error) {
        console.error('Error:', error);
        formMessage.classList.add('error');
        formMessage.textContent = 'Error sending message. Please try again later.';
      }
    });
  }
});
