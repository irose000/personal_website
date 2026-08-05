import { FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaFileDownload, FaAngellist, FaTrophy } from 'react-icons/fa';
import './App.css';

function App() {
  // Update these with your actual information
  const personalInfo = {
    fullName: "Ian Rose",
    title: "Software Engineer",
    email: "ian.kyle.rose@gmail.com",
    phone: "+1 (925)482-4588",
    linkedin: "https://www.linkedin.com/in/irose/",
    github: "https://github.com/irose000",
    wellfound: "https://wellfound.com/u/ian-rose-5",
    // Google Drive Resume: Replace YOUR_FILE_ID below with your file ID
    // To get the file ID: Share your PDF > "Anyone with the link" > copy ID from URL
    // Example URL: https://drive.google.com/file/d/ABC123xyz/view → ID is "ABC123xyz"
    resumeFileId: "1g_LS7H1mYhzIchZ_8Z8fOp-5kwMVi8H1", // ← PASTE YOUR FILE ID HERE
  };

  // Google Drive URLs (auto-generated from fileId)
  const resumeViewUrl = `https://drive.google.com/file/d/${personalInfo.resumeFileId}/view`;
  const resumeDownloadUrl = `https://drive.google.com/uc?export=download&id=${personalInfo.resumeFileId}`;

  return (
    <div className="app">
      <div className="background-gradient"></div>
      
      <main className="container">
        {/* Bio Card - compact */}
        <div className="card">
          <div className="profile-section">
            <h1 className="name">{personalInfo.fullName}</h1>
            <p className="title">{personalInfo.title}</p>
          </div>

          <div className="contact-section">
            <a href={`mailto:${personalInfo.email}`} className="contact-item">
              <FaEnvelope className="icon" />
              <span>{personalInfo.email}</span>
            </a>
            
            <a href={`tel:${personalInfo.phone.replace(/\D/g, '')}`} className="contact-item">
              <FaPhone className="icon" />
              <span>{personalInfo.phone}</span>
            </a>
          </div>

          <div className="social-section">
            <a 
              href={personalInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link linkedin"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
            
            <a 
              href={personalInfo.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link github"
              aria-label="GitHub Profile"
            >
              <FaGithub />
              <span>GitHub</span>
            </a>
            
            <a 
              href={personalInfo.wellfound} 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link wellfound"
              aria-label="Wellfound Profile"
            >
              <FaAngellist />
              <span>Wellfound</span>
            </a>
          </div>
        </div>

        {/* Highlights & Resume - wider section */}
        <div className="details-section">
          <div className="highlights-section">
            <h2><FaTrophy className="section-icon" /> Career Highlights</h2>
            <div className="highlights-grid">
              <div className="highlight-card">
                <span className="company">Forkast</span>
                <span className="achievement">Designed and built agentic AI trading platform with security-first architecture. Solo designed and built automated market-making system from scratch for prediction market liquidity</span>
              </div>
              <div className="highlight-card">
                <span className="company">LMI Technologies</span>
                <span className="achievement">Developed custom technical solutions for Apple's manufacturing quality control, resulting in $10M+ in sales</span>
              </div>
              <div className="highlight-card">
                <span className="company">Tesla</span>
                <span className="achievement">Implemented traceability system and performed exploratory data analysis resulting in upstream changes yielding savings in excess of $5,000/day</span>
              </div>
            </div>
          </div>

          <div className="resume-section">
            <h2>Resume</h2>
            <div className="resume-actions">
              <a 
                href={resumeViewUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaFileDownload />
                <span>View Resume</span>
              </a>
              <a 
                href={resumeDownloadUrl} 
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FaFileDownload />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {personalInfo.fullName}</p>
      </footer>
    </div>
  );
}

export default App;
