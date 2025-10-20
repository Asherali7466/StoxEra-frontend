import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      {/* Top Section */}
      <div className="p-5" id="supportWrapper">
        <h4 className="fw-bold m-0">Support Portal</h4>
        <a href="#" style={{ textDecoration: "none" }}>
          Track Tickets
        </a>
      </div>

      {/* Main Content */}
      <div className="row p-5 m-3">
        {/* Left Column */}
        <div className="col-md-6 p-3">
          <h1 className="fs-3 mb-4">
            Search for an answer or browse help topics to create a ticket
          </h1>

          <input type="text" placeholder="Eg. how do I activate F&O" />

          <div className="mt-4" style={{ lineHeight: "2" }}>
            <a href="#" style={{ textDecoration: "none", color: "white", display: "block" }}>
              Track account opening
            </a>
            <a href="#" style={{ textDecoration: "none", color: "white", display: "block" }}>
              Track segment activation
            </a>
            <a href="#" style={{ textDecoration: "none", color: "white", display: "block" }}>
              Intraday margins
            </a>
            <a href="#" style={{ textDecoration: "none", color: "white", display: "block" }}>
              Kite user manual
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-md-6 p-3">
          <h1 className="fs-3 mb-4">Featured</h1>
          <ol style={{ lineHeight: "2" }}>
            <li>
              <a href="#" style={{ textDecoration: "none", color: "white" }}>
                Current Takeovers and Delisting - January 2024
              </a>
            </li>
            <li>
              <a href="#" style={{ textDecoration: "none", color: "white" }}>
                Latest Intraday leverages - MIS & CO
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
