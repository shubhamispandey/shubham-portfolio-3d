import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Development Engineer</h4>
                <h5>Jio Platforms Ltd</h5>
              </div>
              <h3>Oct 2023 – Present</h3>
            </div>
            <p>
              Building scalable Rule Engine, MDM system, and Form Builder using
              Micro-frontend architecture. Integrated RESTful APIs and
              socket-based services for real-time updates. Contributing to
              QSYS and backend services with Java/Spring Boot.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>Koinx</h5>
              </div>
              <h3>Feb 2023 – Aug 2023</h3>
            </div>
            <p>
              Developed frontend solutions and responsive interfaces for
              crypto and web3 products.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>React Js Developer</h4>
                <h5>BSS</h5>
              </div>
              <h3>May 2021 – May 2022</h3>
            </div>
            <p>
              Built React-based applications and maintained frontend
              features for enterprise projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Front End Developer</h4>
                <h5>PrepMaestro</h5>
              </div>
              <h3>Feb 2022 – Aug 2022</h3>
            </div>
            <p>
              Developed front-end features and user interfaces for the
              PrepMaestro learning platform.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
