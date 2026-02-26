let isEditing = false;
let currentProjectId = null;

document.addEventListener('DOMContentLoaded', () => {
  loadProfile();
  loadProjects();
});

// Load Profile Data
async function loadProfile() {
  try {
    const res = await fetch('/api/profile');
    const profile = await res.json();
    if(res.ok) {
        document.getElementById('profileName').value = profile.name || '';
        document.getElementById('profileTitle').value = profile.title || '';
        document.getElementById('profileBio').value = profile.bio || '';
        document.getElementById('githubUrl').value = profile.socialLinks?.github || '';
        document.getElementById('linkedinUrl').value = profile.socialLinks?.linkedin || '';
    }
  } catch (err) { console.error('Error loading profile:', err); }
}

// Load Projects for Management
async function loadProjects() {
  const list = document.getElementById('projectList');
  try {
    const res = await fetch('/api/projects');
    const projects = await res.json();
    list.innerHTML = '';
    
    projects.forEach(project => {
      const tr = document.createElement('tr');
      tr.style.borderBottom = '1px solid var(--card-border)';
      tr.innerHTML = `
        <td style="padding: 1rem; font-weight: 600;">${project.title}</td>
        <td style="padding: 1rem;">${project.technologies.slice(0, 3).join(', ')}</td>
        <td style="padding: 1rem; text-align: right;">
          <button onclick="editProject('${project._id}')" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; margin-right: 0.5rem;">Edit</button>
          <button onclick="deleteProject('${project._id}')" class="btn" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; color: #ff4444; border: 1px solid #ff4444;">Delete</button>
        </td>
      `;
      list.appendChild(tr);
    });
  } catch (err) { console.error('Error loading projects:', err); }
}

// Handle Profile Update
document.getElementById('profileForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = document.getElementById('profileStatus');
  const cvFileInput = document.getElementById('cvFile');
  const cvFile = cvFileInput.files[0];
  
  status.textContent = 'Saving Profile...';
  
  try {
    let cvUrl = null;
    if (cvFile) {
        const formData = new FormData();
        formData.append('image', cvFile); // Using the same upload endpoint
        const uploadRes = await fetch('/api/upload', { method: 'POST', body: formData });
        if(uploadRes.ok) {
            const result = await uploadRes.json();
            cvUrl = result.filePath;
        }
    }

    const profileData = {
      name: document.getElementById('profileName').value,
      title: document.getElementById('profileTitle').value,
      bio: document.getElementById('profileBio').value,
      socialLinks: {
        github: document.getElementById('githubUrl').value,
        linkedin: document.getElementById('linkedinUrl').value
      }
    };
    if(cvUrl) profileData.cvUrl = cvUrl;

    const res = await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profileData)
    });
    if(res.ok) {
      status.style.color = 'var(--primary)';
      status.textContent = 'Profile updated successfully!';
    }
  } catch (err) { status.textContent = 'Error updating profile.'; }
});

// Edit Project Mode
window.editProject = async (id) => {
  try {
    const res = await fetch(`/api/projects/${id}`);
    const project = await res.json();
    
    document.getElementById('projectId').value = project._id;
    document.getElementById('title').value = project.title;
    document.getElementById('description').value = project.description;
    document.getElementById('content').value = project.content || '';
    document.getElementById('technologies').value = project.technologies.join(', ');
    document.getElementById('githubLink').value = project.githubLink || '';
    document.getElementById('liveDemoLink').value = project.liveDemoLink || '';
    
    isEditing = true;
    currentProjectId = id;
    document.getElementById('formTitle').textContent = 'Update Project';
    document.getElementById('submitBtn').textContent = 'Update Deployment';
    document.getElementById('cancelEdit').style.display = 'inline-block';
    
    // Clear required on image if editing
    document.getElementById('imageFile').required = false;
    
    window.scrollTo({ top: document.getElementById('formTitle').offsetTop - 100, behavior: 'smooth' });
  } catch (err) { console.error(err); }
};

document.getElementById('cancelEdit').addEventListener('click', () => {
    isEditing = false;
    currentProjectId = null;
    document.getElementById('adminForm').reset();
    document.getElementById('formTitle').textContent = 'Add New Project';
    document.getElementById('submitBtn').textContent = 'Deploy Project';
    document.getElementById('cancelEdit').style.display = 'none';
    document.getElementById('imageFile').required = true;
});

// Handle Project Submit (Add or Update)
document.getElementById('adminForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = document.getElementById('adminStatus');
  const submitBtn = document.getElementById('submitBtn');
  const fileInput = document.getElementById('imageFile');
  const imageFile = fileInput.files[0];
  
  status.textContent = 'Deploying...';
  submitBtn.disabled = true;

  try {
    let imagePath = null;
    
    // 1. Handle image upload if a new file is selected
    if (imageFile) {
      const uploadData = new FormData();
      uploadData.append('image', imageFile);
      const uploadRes = await fetch('/api/upload', { method: 'POST', body: uploadData });
      if (!uploadRes.ok) throw new Error('Image upload failed');
      const uploadResult = await uploadRes.json();
      imagePath = uploadResult.filePath;
    }

    // 2. Prepare project data
    const projectData = {
      title: document.getElementById('title').value,
      description: document.getElementById('description').value,
      content: document.getElementById('content').value,
      technologies: document.getElementById('technologies').value.split(',').map(t => t.trim()),
      githubLink: document.getElementById('githubLink').value,
      liveDemoLink: document.getElementById('liveDemoLink').value
    };
    
    if(imagePath) projectData.image = imagePath;

    // 3. Send request (POST or PUT)
    const url = isEditing ? `/api/projects/${currentProjectId}` : '/api/projects';
    const method = isEditing ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData)
    });

    if (response.ok) {
      status.style.color = 'var(--primary)';
      status.textContent = isEditing ? 'Update complete!' : 'Deployment complete!';
      if(!isEditing) e.target.reset();
      loadProjects();
      if(isEditing) {
          setTimeout(() => document.getElementById('cancelEdit').click(), 2000);
      }
    } else {
      throw new Error('Project action failed');
    }
  } catch (err) {
    status.style.color = '#ff4444';
    status.textContent = `Error: ${err.message}`;
  } finally {
    submitBtn.disabled = false;
  }
});

// Delete Project
window.deleteProject = async (id) => {
  if (!confirm('Abort this project deployment? Action cannot be undone.')) return;
  try {
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    if (res.ok) loadProjects();
    else alert('Failed to delete');
  } catch (err) { console.error(err); }
};
