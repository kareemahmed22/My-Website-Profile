// --- Handle Preloader ---
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('hidden');
    setTimeout(() => preloader.style.display = 'none', 500);
  }
});

// --- Fetch & Update Profile Data ---
async function updateBranding() {
    try {
        const res = await fetch('/api/profile');
        const profile = await res.json();
        if(!res.ok) return;

        // Global
        const navLogo = document.getElementById('navLogo');
        if(navLogo && profile.name) {
            navLogo.textContent = `${profile.name.split(' ')[0] || 'Kareem'}.dev`;
        }

        // Home Specific
        const heroBio = document.getElementById('heroBio');
        if(heroBio && profile.bio) heroBio.textContent = profile.bio;

        const cvLink = document.getElementById('cvLink');
        if(cvLink) cvLink.href = profile.cvUrl || '#';

        // Profile Section
        const profileName = document.getElementById('profileName');
        if(profileName && profile.name) profileName.textContent = profile.name;

        const profileTitle = document.getElementById('profileTitle');
        if(profileTitle && profile.title) profileTitle.textContent = profile.title;

        const profileImg = document.getElementById('profileImg');
        if(profileImg && profile.image) profileImg.src = profile.image;

    } catch (err) { console.error('Branding fetch error:', err); }
}

document.addEventListener('DOMContentLoaded', () => {
  updateBranding();
  
  // Theme Toggle Logic
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // Initialize Theme
  if (localStorage.getItem('theme') === 'light') {
    body.setAttribute('data-theme', 'light');
    themeToggle.textContent = '🌙';
  }

  themeToggle.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
      body.setAttribute('data-theme', 'light');
      themeToggle.textContent = '🌙';
      localStorage.setItem('theme', 'light');
    } else {
      body.setAttribute('data-theme', 'dark');
      themeToggle.textContent = '☀️';
      localStorage.setItem('theme', 'dark');
    }
  });
});
