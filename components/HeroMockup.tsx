export function HeroMockup() {
  return (
    <div className="hero-mockup" aria-hidden="true">
      <div className="phone phone-main">
        <div className="phone-speaker" />
        <div className="phone-screen">
          <img
            src="https://images.pexels.com/photos/7103192/pexels-photo-7103192.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt=""
          />
          <div className="phone-overlay">
            <span>Welcome</span>
            <strong>RwandaVote</strong>
            <button type="button">Start voting</button>
          </div>
        </div>
      </div>

      <div className="phone phone-side">
        <div className="phone-speaker" />
        <div className="ballot-screen">
          <span className="tiny-label">Ballot</span>
          <strong>Board election</strong>
          <div className="choice selected">
            <span />
            Candidate A
          </div>
          <div className="choice">
            <span />
            Candidate B
          </div>
          <button type="button">Submit ballot</button>
        </div>
      </div>

      <div className="floating-card turnout-card">
        <span>Turnout</span>
        <strong>68%</strong>
        <div className="meter">
          <i />
        </div>
      </div>

      <div className="floating-card receipt-card">
        <span>Receipt issued</span>
        <strong>RW-49A7</strong>
      </div>

      <div className="photo-pill">
        <img
          src="https://images.pexels.com/photos/7103170/pexels-photo-7103170.jpeg?auto=compress&cs=tinysrgb&w=900"
          alt=""
        />
        <div>
          <strong>Secure vote</strong>
          <span>Mobile, web, and paper</span>
        </div>
      </div>
    </div>
  );
}
