document.addEventListener('DOMContentLoaded', async () => {
  const details = document.getElementById('projectDetails');
  if(!details) return;
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get('id');

  if (!projectId) {
    details.innerHTML = '<div style="text-align: center; padding: 5rem;"><h2>System Error: Project ID missing.</h2><a href="projects.html" class="btn btn-primary" style="margin-top: 1rem;">Back to Projects</a></div>';
    return;
  }

  try {
    const response = await fetch(`/api/projects/${projectId}`);
    const project = await response.json();
    if (!response.ok) throw new Error(project.message);

    details.innerHTML = `
      <div class="details-hero" data-aos="zoom-out">
        <img src="${project.image}" alt="${project.title}">
      </div>

      <div class="details-grid">
        <div data-aos="fade-up">
          <h1 style="font-size: 3.5rem; margin-bottom: 2rem;">${project.title}</h1>
          
          <div class="rich-content">
            <h2>Overview</h2>
            <p>${project.description}</p>
            
            ${project.content ? `
                <h2>Technical Deep Dive</h2>
                <div style="white-space: pre-line;">${project.content}</div>
            ` : `
                <h2>Architecture & Implementation</h2>
                <p>This project was engineered with a focus on high-availability and clean architecture principles. Using Node.js for the core logic, it implements efficient data processing pipelines and secure API endpoints.</p>
                <p>The system was designed to handle concurrent requests with minimal latency, utilizing MongoDB for flexible yet performant data persistence.</p>
            `}
          </div>
        </div>

        <div class="sidebar" data-aos="fade-left">
          <div class="sidebar-card">
            <h3 style="margin-bottom: 1.5rem;">Stack & Tools</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 2.5rem;">
              ${project.technologies.map(tech => `<span class="tag" style="padding: 0.6rem 1rem; background: var(--primary); color: white; font-weight: 600;">${tech}</span>`).join('')}
            </div>
            
            <div style="display: grid; gap: 1rem;">
              <a href="${project.githubLink}" target="_blank" class="btn btn-primary" style="text-align: center;">Source Code</a>
              ${project.liveDemoLink ? `<a href="${project.liveDemoLink}" target="_blank" class="btn btn-outline" style="text-align: center;">Live Implementation</a>` : ''}
            </div>

             <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--card-border);">
                <p style="font-size: 0.9rem; color: var(--text-muted);">Deployed on: ${new Date(project.createdAt).toLocaleDateString()}</p>
             </div>
          </div>
        </div>
      </div>
    `;

    // Initialize AOS for new elements
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
        }
      });
    }, { threshold: 0.1 });

    details.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

  } catch (err) {
    details.innerHTML = `<div class="container" style="text-align: center; margin-top: 150px;">
      <h2 style="color: #ff4444;">Architecture Error</h2>
      <p>${err.message}</p>
      <a href="projects.html" class="btn btn-outline" style="margin-top: 2rem;">Back to Projects</a>
    </div>`;
  }
});
