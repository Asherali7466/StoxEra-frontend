import React from "react";

function Universe() {
  const imageStyle = {
    width: "120px",        // uniform width
    height: "auto",        // keeps original aspect ratio
    objectFit: "contain",  // ensures the image fits neatly
  };

  return (
    <div className="container mt-5 text-center">
      <h1>The StoxEra Universe</h1>
      <p className="text-muted">
        Extend your trading and investment experience even further with our
        partner platforms
      </p>

      <div className="row justify-content-center mt-5">
        <div className="col-6 col-md-4 p-3">
          <img src="media/images/smallcaseLogo.png" alt="Smallcase" style={imageStyle} />
          <p className="text-small text-muted mt-2">Thematic investment platform</p>
        </div>

        <div className="col-6 col-md-4 p-3">
          <img src="media/images/streakLogo.png" alt="Streak" style={imageStyle} />
          <p className="text-small text-muted mt-2">Algo & strategy platform</p>
        </div>

        <div className="col-6 col-md-4 p-3">
          <img src="media/images/sensibullLogo.svg" alt="Sensibull" style={imageStyle} />
          <p className="text-small text-muted mt-2">Options trading platform</p>
        </div>

        <div className="col-6 col-md-4 p-3">
          <img src="media\images\zerodhaFundhouse.png" alt="Zerodha Fundhouse" style={imageStyle} />
          <p className="text-small text-muted mt-2">Asset Management</p>
        </div>

        <div className="col-6 col-md-4 p-3">
          <img src="media/images/goldenpiLogo.png" alt="GoldenPi" style={imageStyle} />
          <p className="text-small text-muted mt-2">Bonds trading platform</p>
        </div>

        <div className="col-6 col-md-4 p-3">
          <img src="media/images/dittoLogo.png" alt="Ditto" style={imageStyle} />
          <p className="text-small text-muted mt-2">Insurance</p>
        </div>
      </div>

      <button
        className="p-2 btn btn-primary fs-5 mb-5"
        style={{ width: "200px", margin: "0 auto" }}
      >
        Signup Now
      </button>
    </div>
  );
}

export default Universe;
