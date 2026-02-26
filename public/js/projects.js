document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('projectsGrid');
  if(!grid) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, { threshold: 0.1 });

  try {
    const response = await fetch('/api/projects');
    if (!response.ok) {
        const text = await response.text();
        console.error('Server error response:', text.substring(0, 100));
        throw new Error(`HTTP ${response.status}: Failed to fetch projects`);
    }
    const projects = await response.json();
    grid.innerHTML = '';
    
    if (projects.length === 0) {
      grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">No projects found. Check back soon!</p>';
      return;
    }

    projects.forEach((project, index) => {
      // Safety checks
      const title = project.title || 'Untitled Project';
      const desc = project.description || 'No description available.';
      const img = project.image || 'https://via.placeholder.com/400x300?text=No+Image';
      const techs = Array.isArray(project.technologies) ? project.technologies : [];
      const id = project._id || index;

      const card = document.createElement('div');
      card.className = 'project-card';
      card.setAttribute('data-aos', 'fade-up');
      card.style.transitionDelay = `${index * 0.1}s`;
      
      card.innerHTML = `
        <div class="project-img-container">
          <img src="${img}" alt="${title}" class="project-img">
        </div>
        <div class="project-content">
          <h3>${title}</h3>
          <p>${desc}</p>
          <div class="tags">
            ${techs.map(tech => `<span class="tag">${tech}</span>`).join('')}
          </div>
          <div class="project-actions">
            <div style="display: flex; gap: 0.5rem;">
               <a href="project-details.html?id=${id}" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.9rem;">Details</a>
               <a href="${project.githubLink || '#'}" target="_blank" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.9rem;">GitHub</a>
            </div>
            <button class="delete-btn" data-id="${id}" title="Delete project" style="background: none; border: none; color: #ff4444; cursor: pointer; opacity: 0.5; transition: 0.3s;">
               <svg style="width: 20px; height: 20px;" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
            </button>
          </div>
        </div>
      `;
      grid.appendChild(card);
      observer.observe(card);
    });

    // Handle Delete Clicks
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const btnElement = e.currentTarget;
        if (!confirm('Are you sure you want to delete this project?')) return;
        const id = btnElement.getAttribute('data-id');
        try {
          const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
          if (res.ok) {
            btnElement.closest('.project-card').style.opacity = '0';
            btnElement.closest('.project-card').style.transform = 'scale(0.9)';
            setTimeout(() => window.location.reload(), 300);
          } else {
            alert('Error deleting project');
          }
        } catch (err) {
          console.error('Delete error:', err);
          alert('Failed to connect to server');
        }
      });
    });
  } catch (err) {
    console.error('Fetch Projects Exception:', err);
    grid.innerHTML = `
      <div style="text-align: center; color: red; padding: 2rem;">
        <p>Failed to load projects: ${err.message}</p>
        <p style="font-size: 0.9rem; margin-top: 1rem; color: var(--text-muted);">
          Please ensure you are accessing via <b>http://localhost:5002</b> and not directly opening the HTML file.
        </p>
      </div>`;
  }
});
