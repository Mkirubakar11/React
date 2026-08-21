function SelfIntroduction() {
  return (
    <div className="heaven">

      {/* Sun */}
      <div className="sun"></div>

      {/* Clouds */}
      <div className="cloud cloud-one"></div>
      <div className="cloud cloud-two"></div>
      <div className="cloud cloud-three"></div>

      {/* Flying birds */}
      <div className="birds">
        <span className="bird bird-one">⌁</span>
        <span className="bird bird-two">⌁</span>
        <span className="bird bird-three">⌁</span>
        <span className="bird bird-four">⌁</span>
      </div>

      {/* Light particles */}
      <div className="spark spark-one">✦</div>
      <div className="spark spark-two">✧</div>
      <div className="spark spark-three">✦</div>
      <div className="spark spark-four">✧</div>

      {/* Main Card */}
      <div className="intro-card">

        <div className="halo">✦</div>

        <div className="contact-info">
          <p>📍 Tamil Nadu, India</p>
          <p>📱 +91 XXXXX XXXXX</p>
        </div>

        <div className="card-content">

          <p className="small-title">
            WELCOME TO MY SPACE
          </p>

          <h1>
            Kirubakar<span>.</span> M
          </h1>

          <p className="role">
            FULL STACK DEVELOPER
          </p>

          <div className="line"></div>

          <div className="info-grid">

            <div className="info-item">
              <span>EDUCATION</span>
              <p>
                Bachelor of Computer Applications
                <br />
                Master of Computer Applications
              </p>
            </div>

            <div className="info-item">
              <span>GITHUB</span>
              <p>github.com/Mkirubakar11</p>
            </div>

            <div className="info-item">
              <span>SKILLS</span>
              <p>
                Python • React • JavaScript • SQL
              </p>
            </div>

            <div className="info-item">
              <span>PROJECTS</span>
              <p>
                Web Applications • React Projects
              </p>
            </div>

          </div>

          <div className="goal">
            <span>CAREER GOAL</span>
            <p>
              To create modern, meaningful and beautiful
              digital experiences as a Full Stack Developer.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default SelfIntroduction;