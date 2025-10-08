import React from 'react'
import "./naviagtion.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub,faLinkedin} from '@fortawesome/free-brands-svg-icons';
import { faEnvelope} from '@fortawesome/free-solid-svg-icons';
import { useEffect,useRef } from 'react';
function Navigation() {
  const aboutRef = useRef(null);
  useEffect(() => {
  const handleScroll = () => {
    if (!aboutRef.current) return;

    const sectionTop = aboutRef.current.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 50 && sectionTop > 0) {
      // heading in view → add class
      aboutRef.current.classList.add("active");
    } else {
      // heading out of view → remove class
      aboutRef.current.classList.remove("active");
    }
  };

  window.addEventListener("scroll", handleScroll);

  // run once on mount
  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

// skills
  const softSkills = [
    "Problem-Solving",
    "Communication",
    "Teamwork",
    "Adaptability",
    "Time Management",
    "Creativity",
    "Critical Thinking"
  ];

  const techSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python (basic)",
    "C++",
    "Excel"
  ];
  

  return (
    <>
    <nav className='navigation-bar'>
        <a className='portfolio'>Portfolio</a>
        <a href='#home'>Home</a>
        <a href='#about'>About</a>
        <a href='#skills'>Skills</a>
        <a href='#projects'>Projects</a>
        <a href='#contact'>Contact</a>
    </nav>
    <section id='home'>
    <div className="profile">
        <div className="content">
            <p className='profession'>Mern-stack</p>
            <p className='profession-1'> <span className='developer'>Developer</span></p>
            <p className='about'>Building digital experience that merge creativity with technology</p>
            <p className='special'>Specializing in modern web development</p>
            <button className='connect-but'><a href='#contact'>Let's connect</a></button>

        </div>
        <div className='pic'>
            <img className='profile-pic' src='WhatsApp Image 2025-10-04 at 18.21.09_3677d8ff.jpg'/>
        </div>
    </div>
    </section>
    <section id='about'>
      <h2 ref={aboutRef} className='about-me'>About Me</h2>
      <p className='about-text'>Hai, I’m<span style={{fontWeight:"bold",marginLeft:"5px"}}>Atchaya Prabha Eswaran</span></p>
      <p className='about-text'>A passionate and enthusiastic developer who loves creating web applications that connect creativity with technology. I completed my Bachelor’s degree in Electronics and Communication Engineering (B.E ECE) in 2025.</p>
      <p className='about-text'>During my college years, I discovered a strong interest in web development, which motivated me to start learning the<span style={{fontWeight:"bold",marginLeft:"10px"}}>MERN stack (MongoDB, Express, React, and Node.js).</span>Over time, I’ve built a solid understanding of frontend development — focusing on clean UI design, responsiveness, and user experience.</p>
      <p className='about-text'>I’ve already completed the<span style={{fontWeight:"bold",marginLeft:"10px",marginRight:"10px"}}>frontend part</span>of the MERN stack and am currently working on<span>real-time projects</span>to enhance my backend and full-stack skills. I enjoy building applications that solve real-world problems while continuously learning and improving my technical abilities.</p>
      <p className='about-text'>Right now, I’m<span style={{fontWeight:"bold",marginLeft:"10px",marginRight:"10px"}}>actively seeking an opportunity</span>as a<span style={{fontWeight:"bold",marginLeft:"10px",marginRight:"10px"}}>MERN Stack Developer</span>where I can contribute my knowledge, collaborate with a skilled team, and grow as a professional in the tech industry. My goal is to keep learning, stay updated with modern technologies, and build products that make an impact.</p>
    </section>
    <section id='skills' className='skills-section'>
            <h2>Skills</h2>
      <div className="skills-container">
        <div className="soft-skills">
          <h3>Soft Skills</h3>
          <ul>
            {softSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
        <div className="tech-skills">
          <h3>Technical Skills</h3>
          <ul>
            {techSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
    <section id='projects' className='project-section'>
      <h2>Projects</h2>
      <div className='section'>
      <div className='project-1'>
      <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpUXLs3RzxFJfm8D2E5VrF6WDBcHnht4xxtw&s'/>
      <p className='project-name' >Amazon Clone</p>
      <div className='pro-1-hover'>
        <ul>
          <li>Developed a frontend replica of Amazon using dummy JSON data.</li>
          <li>Implemented dynamic product listing, search functionality, category filtering, and add-to-cart feature.</li>
          <li>Technologies: React.js, CSS.</li>
          <li>Status: Front page completed; cart and search fully functional.</li>
        </ul>
      </div>
      </div>
      <div className='project-2'>
      <img src='data:image/jpeg;base64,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'/>
      <p className='project-name'>Hospital Appoinment Booking</p>
           <div className='pro-1-hover'>
        <ul>
          <li>Developed a web application for hospital appointment scheduling.</li>
          <li>Features include patient detail input, appointment confirmation, and appointment history view.</li>
          <li>Technologies: React.js, HTML, CSS (minimal).</li>
          <li>Status: Core functionality completed; UI under enhancement.</li>
        </ul>
      </div>
      </div> 
      <div className='project-3'>
        <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVAcDk7wnqGQuqbLvLVwUAvWB-FsZq1jT-og&s'/>
        <p className='project-name' >Resume Builder</p>
        <div className='pro-1-hover'>
        <ul>
          <li>Created a web app that allows users to input personal and professional details to generate resumes.</li>
          <li>Features include form-based data entry and one-click downloadable resume output.</li>
          <li>Technologies: React.js, HTML, CSS (minimal).</li>
          <li>Status: Core functionality completed; styling improvements in progress.</li>
        </ul>
      </div> 
      </div>
      <div className='project-4'>
        <img src='data:image/png;base64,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'/>
        <p className='project-name'>Self Portfolio</p>
                <div className='pro-1-hover'>
        <ul>
          <li>Created a personal portfolio website to showcase skills and projects.</li>
          <li>Features include interactive navigation, skills section, and project showcase.</li>
          <li>echnologies: React.js, CSS.</li>
          <li>Status: Frontend completed; responsive design in progress.</li>
        </ul>
      </div>
      </div>
      </div>
    </section>
    <section className="contact" id="contact">
  <h2 className="contact-title">Contact <span>Me</span></h2>

  <div className="contact-container">
    {/* Left side - contact info */}
    <div className="contact-info">
      <p><strong>Email:</strong> rioatchu@gmail.com</p>
      <p><strong>Phone:</strong> +91 9943771975</p>
      <p><strong>Location:</strong> Coimbatore, India</p>

      <div className="social-icons">
        <a href="https://github.com/rioatchu-max" target="_blank" rel="noreferrer">
         <FontAwesomeIcon icon={faGithub} size="2x" color="#333" />
        </a>
        <a href="https://www.linkedin.com/in/atchaya-prabha-eswaran-176082253?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">
         <FontAwesomeIcon icon={faLinkedin} size="2x" color="#333" />
        </a>
        <a href="mailto:rioatchu@gmail.com">
           <FontAwesomeIcon icon={faEnvelope} size="2x" color="#333" />
        

        </a>
      </div>
    </div>

    {/* Right side - contact form */}
    <form className="contact-form">
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea placeholder="Your Message" required></textarea>
      <button type="submit">Send Message</button>
    </form>
  </div>
</section>

    </>
  )
}

export default Navigation;