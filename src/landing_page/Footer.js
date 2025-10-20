import React from "react";

function Footer() {
  const linkStyle = {
    textDecoration: "none",
    color: "rgba(0, 0, 0, 0.6)",
    display: "block",
    marginBottom: "8px",
    fontSize: "14px",
  };

  const linkHover = {
    color: "#007BFF",
  };

  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col">
            <h3
              style={{
                color: "#007BFF",
                letterSpacing: "2px",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              StoxEra
            </h3>
            <p className="text-muted">
              &copy; 2010 - 2024, Not StoxEra Broking Ltd. All rights reserved.
            </p>
          </div>

          <div className="col">
            <p className="fw-bold">Company</p>
            {[
              "About",
              "Products",
              "Pricing",
              "Referral programme",
              "Careers",
              "StoxEra.tech",
              "Press & media",
              "StoxEra cares (CSR)",
            ].map((text, i) => (
              <a
                key={i}
                href="#"
                style={linkStyle}
                onMouseEnter={(e) =>
                  (e.target.style.color = linkHover.color)
                }
                onMouseLeave={(e) =>
                  (e.target.style.color = linkStyle.color)
                }
              >
                {text}
              </a>
            ))}
          </div>

          <div className="col">
            <p className="fw-bold">Support</p>
            {[
              "Contact",
              "Support portal",
              "Z-Connect blog",
              "List of charges",
              "Downloads & resources",
            ].map((text, i) => (
              <a
                key={i}
                href="#"
                style={linkStyle}
                onMouseEnter={(e) =>
                  (e.target.style.color = linkHover.color)
                }
                onMouseLeave={(e) =>
                  (e.target.style.color = linkStyle.color)
                }
              >
                {text}
              </a>
            ))}
          </div>

          <div className="col">
            <p className="fw-bold">Account</p>
            {["Open an account", "Fund transfer", "60 day challenge"].map(
              (text, i) => (
                <a
                  key={i}
                  href="#"
                  style={linkStyle}
                  onMouseEnter={(e) =>
                    (e.target.style.color = linkHover.color)
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.color = linkStyle.color)
                  }
                >
                  {text}
                </a>
              )
            )}
          </div>
        </div>

        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            StoxEra Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through StoxEra Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through StoxEra Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: StoxEra Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India.
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of grievances.
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary,
            you need not undergo the same process again when you approach
            another intermediary."
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
