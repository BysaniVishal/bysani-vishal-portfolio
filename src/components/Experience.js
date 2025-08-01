import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="section scroll-animate">
      <h2>Experience</h2>
      <div className="experience-grid">
        <div className="experience-item">
          <h3>Power Apps Intern</h3>
          <div className="company">Krish Services Group</div>
          <div className="duration">June 2025 – July 2025</div>
          <ul>
            <li>Built an Employee Management App with Canva UI, CRUD operations & Power Automate flows for real-time actions.</li>
            <li>Developed a Shopping Cart app leveraging Grid controls for smooth product selection and management.</li>
            <li>Hands-on experience with Power Apps, Power Automate, Canva, and low-code UI/UX design.</li>
          </ul>
        </div>

        <div className="experience-item">
          <h3>Data Science & Analytics Intern</h3>
          <div className="company">Zidio Development</div>
          <div className="duration">July 2025 - Present</div>
          <ul>
            <li>Performed time series analysis on stock market data using ARIMA and Prophet models to forecast future trends.</li>
            <li>Applied tools like Pandas, Matplotlib, and Scikit-learn to derive insights and build predictive models.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience; 