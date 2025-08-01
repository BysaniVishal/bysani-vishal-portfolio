import React from 'react';

const Achievements = () => {
  return (
    <section id="achievements" className="section scroll-animate">
      <h2>Achievements</h2>
      
      <div className="achievement-item">
        <h3>INMS Conference Presentation – IIT Madras</h3>
        <p>Co-presented on the intersection of mythology, technology, and sustainability, analyzing Bayesian networks, Q-learning, and Decision Trees. Explored memory representations in media in collaboration with Dr. Nimeshika Venkatesan.</p>
      </div>

      <div className="achievement-item">
        <h3>SAP HackFest 2025 National Finalist</h3>
        <p>Ranked among the Top 200 out of 4,000+ teams, advancing to the National round after successfully clearing Regional and State Hub rounds. Proposed GlassBox AI- a Fairness Detector concept aimed at enabling bias detection, fairness evaluation, and transparent model filtering for ethical AI adoption in business.</p>
      </div>

      <div className="achievement-item">
        <h3>HackOn with Amazon 2025</h3>
        <p>Ranked among the top 1,800 of 15,000+ teams by proposing an enhanced Amazon Fire TV experience via personalized content suggestions leveraging social media activity of the user.</p>
      </div>
    </section>
  );
};

export default Achievements; 