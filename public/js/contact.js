document.getElementById('contactForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };

  const submitBtn = e.target.querySelector('button[type="submit"]');
  const btnContent = submitBtn.innerHTML;

  if(status) {
      status.textContent = 'Initiating Secure Connection...';
      status.style.color = 'var(--primary)';
  }
  
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>Sending...</span><div class="loader-spinner" style="width: 15px; height: 15px; border-width: 2px;"></div>';

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const result = await response.json();
    if (response.ok) {
      if(status) { 
          status.style.color = '#10b981'; 
          status.textContent = '✓ ' + (result.message || 'Message sent successfully!'); 
      }
      e.target.reset();
    } else {
      if(status) { 
          status.style.color = '#ef4444'; 
          status.textContent = '✕ ' + (result.message || 'Error occurred.'); 
      }
    }
  } catch (err) {
    if(status) { 
        status.style.color = '#ef4444'; 
        status.textContent = '✕ Network Error. Please try again.'; 
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = btnContent;
  }
});
