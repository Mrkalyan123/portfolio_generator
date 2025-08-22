import React, { useState } from 'react';
import './PortfolioGenerator.css';

const PortfolioGenerator = ({ portfolioData, updatePortfolioData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [formData, setFormData] = useState({ ...portfolioData });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSkillChange = (index, value) => {
    const newSkills = [...formData.skills];
    newSkills[index] = value;
    setFormData({
      ...formData,
      skills: newSkills
    });
  };

  const addSkill = () => {
    setFormData({
      ...formData,
      skills: [...formData.skills, '']
    });
  };

  const removeSkill = (index) => {
    const newSkills = [...formData.skills];
    newSkills.splice(index, 1);
    setFormData({
      ...formData,
      skills: newSkills
    });
  };

  const handleProjectChange = (index, field, value) => {
    const newProjects = [...formData.projects];
    newProjects[index][field] = value;
    setFormData({
      ...formData,
      projects: newProjects
    });
  };

  const addProject = () => {
    setFormData({
      ...formData,
      projects: [...formData.projects, {
        title: '',
        description: '',
        technologies: [],
        link: ''
      }]
    });
  };

  const removeProject = (index) => {
    const newProjects = [...formData.projects];
    newProjects.splice(index, 1);
    setFormData({
      ...formData,
      projects: newProjects
    });
  };

  const handleContactChange = (field, value) => {
    setFormData({
      ...formData,
      contact: {
        ...formData.contact,
        [field]: value
      }
    });
  };

  const handleSocialChange = (platform, value) => {
    setFormData({
      ...formData,
      social: {
        ...formData.social,
        [platform]: value
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePortfolioData(formData);
    setIsOpen(false);
    alert('Portfolio updated successfully!');
  };

  return (
    <>
      <button className="generator-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Close Editor' : 'Edit Portfolio'}
      </button>
      
      {isOpen && (
        <div className="portfolio-generator-overlay">
          <div className="portfolio-generator">
            <h2>Portfolio Generator</h2>
            
            <div className="generator-tabs">
              <button 
                className={activeTab === 'personal' ? 'active' : ''}
                onClick={() => setActiveTab('personal')}
              >
                Personal Info
              </button>
              <button 
                className={activeTab === 'skills' ? 'active' : ''}
                onClick={() => setActiveTab('skills')}
              >
                Skills
              </button>
              <button 
                className={activeTab === 'projects' ? 'active' : ''}
                onClick={() => setActiveTab('projects')}
              >
                Projects
              </button>
              <button 
                className={activeTab === 'contact' ? 'active' : ''}
                onClick={() => setActiveTab('contact')}
              >
                Contact
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="generator-form">
              {activeTab === 'personal' && (
                <div className="form-section">
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>About Me</label>
                    <textarea
                      name="about"
                      value={formData.about}
                      onChange={handleChange}
                      rows="4"
                    />
                  </div>
                </div>
              )}
              
              {activeTab === 'skills' && (
                <div className="form-section">
                  <h3>Skills</h3>
                  {formData.skills.map((skill, index) => (
                    <div key={index} className="skill-input-group">
                      <input
                        type="text"
                        value={skill}
                        onChange={(e) => handleSkillChange(index, e.target.value)}
                        placeholder="Skill name"
                      />
                      <button type="button" onClick={() => removeSkill(index)}>Remove</button>
                    </div>
                  ))}
                  <button type="button" onClick={addSkill} className="add-button">
                    + Add Skill
                  </button>
                </div>
              )}
              
              {activeTab === 'projects' && (
                <div className="form-section">
                  <h3>Projects</h3>
                  {formData.projects.map((project, index) => (
                    <div key={index} className="project-input-group">
                      <div className="form-group">
                        <label>Project Title</label>
                        <input
                          type="text"
                          value={project.title}
                          onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Description</label>
                        <textarea
                          value={project.description}
                          onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                          rows="3"
                        />
                      </div>
                      <div className="form-group">
                        <label>Technologies (comma separated)</label>
                        <input
                          type="text"
                          value={project.technologies.join(', ')}
                          onChange={(e) => handleProjectChange(index, 'technologies', e.target.value.split(',').map(t => t.trim()))}
                        />
                      </div>
                      <div className="form-group">
                        <label>Project Link</label>
                        <input
                          type="text"
                          value={project.link}
                          onChange={(e) => handleProjectChange(index, 'link', e.target.value)}
                        />
                      </div>
                      <button type="button" onClick={() => removeProject(index)} className="remove-button">
                        Remove Project
                      </button>
                    </div>
                  ))}
                  <button type="button" onClick={addProject} className="add-button">
                    + Add Project
                  </button>
                </div>
              )}
              
              {activeTab === 'contact' && (
                <div className="form-section">
                  <h3>Contact Information</h3>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={formData.contact.email}
                      onChange={(e) => handleContactChange('email', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="text"
                      value={formData.contact.phone}
                      onChange={(e) => handleContactChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      value={formData.contact.location}
                      onChange={(e) => handleContactChange('location', e.target.value)}
                    />
                  </div>
                  <h3>Social Links</h3>
                  <div className="form-group">
                    <label>GitHub URL</label>
                    <input
                      type="url"
                      value={formData.social.github}
                      onChange={(e) => handleSocialChange('github', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>LinkedIn URL</label>
                    <input
                      type="url"
                      value={formData.social.linkedin}
                      onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Twitter URL</label>
                    <input
                      type="url"
                      value={formData.social.twitter}
                      onChange={(e) => handleSocialChange('twitter', e.target.value)}
                    />
                  </div>
                </div>
              )}
              
              <div className="form-actions">
                <button type="submit" className="btn">Save Changes</button>
                <button type="button" onClick={() => setIsOpen(false)} className="btn btn-outline">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default PortfolioGenerator;