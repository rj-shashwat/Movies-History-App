import React from 'react';

export default function LoginArea({ 
  showLoginScreen, error, name, pass, 
  setName, setPass, submitLoginForm, 
  clickGoogleBtn, switchScreen 
}) {
  return (
    <div className="container d-flex align-items-center" style={{ minHeight: '90vh' }}>
      <div className="row w-100 justify-content-between align-items-center">
        
        <div className="col-md-6 mb-5 mb-md-0 text-center text-md-start pe-md-5">
          <h1 className="display-2 fw-bold fst-italic text-primary" style={{ letterSpacing: '-2px', lineHeight: '1' }}>
            MOVIESSS..........
          </h1>
          <h1 className="display-2 fw-bold fst-italic text-danger mt-1 position-relative d-inline-block" style={{ letterSpacing: '-2px', lineHeight: '1' }}>
            HISTORY........
            <img 
              src="/1f445c074ea6dae7bb71bd667aeab169-removebg-preview.png" 
              alt="Spider-Man" 
              style={{ 
                position: 'absolute', right: '15px', top: '65px', width: '130px', zIndex: 10 
              }} 
            />
          </h1>
          <h2 className="display-6 fst-italic text-light opacity-75 mt-3">
            collection
          </h2>
        </div>

        <div className="col-md-5 col-sm-10 mx-auto">
          <div className="card shadow-lg border-secondary">
            <div className="card-header border-secondary text-center text-light fw-bold py-3 fs-5">
              {showLoginScreen ? 'Login' : 'Create an Account'}
            </div>
            <div className="card-body p-4">

              {error !== '' ? (
                <div className="alert alert-danger py-2 mb-3 text-center">
                  {error}
                </div>
              ) : null}

              <form onSubmit={submitLoginForm}>
                <div className="mb-3">
                  <label className="form-label text-light">Username</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value.replace(/ /g, '_'))}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label text-light">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    required
                  />
                  {!showLoginScreen ? (
                    <small className="form-text text-danger mt-2 d-block">
                      * Must have 1 capital letter, 1 number, and 1 special character.
                    </small>
                  ) : null}
                </div>
                <button type="submit" className="btn btn-primary w-100 mb-3">
                  {showLoginScreen ? 'Login' : 'Create Account'}
                </button>
                
                <button type="button" className="btn btn-outline-light w-100 mb-2" onClick={clickGoogleBtn}>
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width="20" className="me-2" />
                  Login with Google
                </button>
                <button type="button" className="btn btn-outline-primary w-100">
                  <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" width="20" className="me-2" />
                  Login with Facebook
                </button>

              </form>

              <div className="text-center mt-3">
                <button type="button" className="btn btn-link text-light opacity-75 text-decoration-none" onClick={switchScreen}>
                  {showLoginScreen ? "Don't have an account? Create one." : "Already have an account? Log in."}
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
