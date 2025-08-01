import React from 'react';

const Projects = () => {
  return (
    <section id="projects" className="section scroll-animate">
      <h2>Projects</h2>
      <div className="projects-grid">
        <div className="project-card">
          <h3>SmartTelAI - Plan Recommender with GenAI Insights</h3>
          <div className="tech-stack">Python, Pandas, Scikit-learn, Clustering</div>
          <ul>
            <li>Developed a telecom plan recommendation engine using clustering and ML models, enhanced with Gemini GenAI for personalized natural-language feedback based on usage patterns on a synthetic dataset of 1000+ profiles.</li>
            <li>Achieved 85%+ prediction accuracy and contextual AI explanation.</li>
          </ul>
        </div>

        <div className="project-card">
          <h3>Integrated Railway Ticket Booking System</h3>
          <div className="tech-stack">C, File Handling</div>
          <ul>
            <li>Built a railway booking system with seat selection, food, and porter services, improving travel convenience.</li>
            <li>Applied Zeller's Congruence and Dijkstra's algorithm to optimize train availability and route suggestions.</li>
          </ul>
        </div>

        <div className="project-card">
          <h3>Budget Finance Tracker</h3>
          <div className="tech-stack">Java, Swing, GridBagLayout, File Handling, OOPS</div>
          <ul>
            <li>Developed a Java-based personal finance app to manage transactions, create budgets, and calculate tax and debt.</li>
            <li>Streamlined payment tracking and decision-making through a unified interface using Swing GUI.</li>
            <li>Applied OOP principles with text file persistence to ensure modularity and data security.</li>
          </ul>
        </div>

        <div className="project-card">
          <h3>Relationship Compatibility Tracker</h3>
          <div className="tech-stack">Python, Pandas, Scikit-learn, K-means, Logistic Regression</div>
          <ul>
            <li>Analyzed 1,000+ row dataset to predict compatibility using K-means clustering and logistic regression.</li>
            <li>Boosted model accuracy by 20% through feature engineering and tuning techniques.</li>
          </ul>
        </div>

        <div className="project-card">
          <h3>Anemia Detection Using Machine Learning</h3>
          <div className="tech-stack">Python, Machine Learning, Scikit-learn, Jupyter Notebook, EDA</div>
          <ul>
            <li>Developed a supervised learning approach to classify individuals as anemic or non-anemic based on medical attributes including hemoglobin levels.</li>
            <li>Implemented comprehensive preprocessing, EDA with visualizations, and feature selection for medical dataset analysis.</li>
            <li>Built and evaluated multiple ML models (Logistic Regression, Decision Trees) with accuracy, precision, recall, and F1-score metrics.</li>
            <li>Created confusion matrix visualizations and easy-to-follow Jupyter notebook for reproducibility and medical research applications.</li>
          </ul>
        </div>

        <div className="project-card">
          <h3>IBM Stock Price Time Series Analysis</h3>
          <div className="tech-stack">Python, Pandas, NumPy, Matplotlib, Statsmodels, Facebook Prophet</div>
          <ul>
            <li>Conducted comprehensive time series analysis on IBM historical stock prices to identify patterns, trends, and seasonality in financial data.</li>
            <li>Implemented data preprocessing, visualization, and trend decomposition techniques for financial time series analysis.</li>
            <li>Built ARIMA models for univariate forecasting and Facebook Prophet for flexible, interpretable forecasts of stock prices.</li>
            <li>Applied statistical and machine learning approaches to predict future stock values with emphasis on financial market analysis.</li>
          </ul>
        </div>

        <div className="project-card">
          <h3>Spotify Clone - Telugu Music Player</h3>
          <div className="tech-stack">HTML, CSS, JavaScript, Frontend Development</div>
          <ul>
            <li>Built a fully functional Spotify clone using vanilla HTML, CSS, and JavaScript without any external libraries or frameworks.</li>
            <li>Implemented a custom music player with Telugu song playlist, dynamic UI updates, and automatic track progression.</li>
            <li>Developed responsive design with custom buttons, smooth animations, and intuitive user experience for music playback.</li>
            <li>Created a complete frontend practice project showcasing modern web development skills and audio handling capabilities.</li>
          </ul>
        </div>

        <div className="project-card">
          <h3>Clima - Weather App</h3>
          <div className="tech-stack">HTML, CSS, JavaScript, OpenWeatherMap API, Geolocation</div>
          <ul>
            <li>Developed a comprehensive weather application that fetches current weather data for user's location and any searched city worldwide.</li>
            <li>Integrated OpenWeatherMap API to retrieve real-time weather information including temperature, humidity, wind speed, and weather conditions.</li>
            <li>Implemented geolocation functionality to automatically detect and display weather for user's current location.</li>
            <li>Built search functionality allowing users to find weather details for any specific city by name with responsive design and intuitive UI.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects; 