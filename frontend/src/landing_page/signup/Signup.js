import React, { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  return (
    <div className="container py-5">
      <div className="row align-items-center justify-content-center g-5 py-4">
        <div className="col-md-6 text-center">
          <h2 className="mb-3">Open a free demat &amp; trading account</h2>
          <p className="text-muted">
            Start investing brokerage-free and join 1+ crore investors and traders.
          </p>
          <p className="text-muted small">
            (Frontend-only demo — no backend or real account is created.)
          </p>
        </div>

        <div className="col-md-5">
          <div className="card shadow-sm border">
            <div className="card-body p-4">
              {submitted ? (
                <div className="text-center py-3">
                  <h5 className="text-success mb-2">Welcome, {name}!</h5>
                  <p className="text-muted small mb-4">
                    Demo signup complete for <strong>{email}</strong>.
                  </p>
                  <Link to="/watchlist" className="btn btn-primary w-100">
                    Open Watchlist
                  </Link>
                </div>
              ) : (
                <>
                  <h4 className="mb-1">Signup now</h4>
                  <p className="text-muted small mb-4">
                    Or explore the live watchlist right away.
                  </p>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold" htmlFor="signup-name">
                        Full Name
                      </label>
                      <input
                        id="signup-name"
                        type="text"
                        className="form-control"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold" htmlFor="signup-email">
                        Email
                      </label>
                      <input
                        id="signup-email"
                        type="email"
                        className="form-control"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">
                      Continue
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
