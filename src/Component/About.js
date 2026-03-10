import bg from "../images/about-bg.jpg";
import main from "../images/main.jpg";

export default function About() {
  return (
    <div className="container my-5">

      {/* Main Background Container */}
      <div
        className="shadow-lg p-4 p-md-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url(${main})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "15px"
        }}
      >

        {/* Hero Section */}
        <div
          className="p-4 p-md-5 mb-4 rounded-3 text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "250px"
          }}
        >
          <div className="container-fluid py-2">
            <h1 className="fw-bold display-6 display-md-4">About iNoteBook</h1>

            <p className="col-lg-8 fs-6 fs-md-5">
              iNoteBook is a secure cloud-based notes application that allows
              users to create, edit, and manage notes from anywhere. Built with
              the MERN stack, it provides authentication and full CRUD
              functionality.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <h2 className="text-center mb-4">Features</h2>

        <div className="row g-4">

          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h5 className="card-title text-success">Secure Login</h5>
                <p className="card-text">
                  Authentication system ensures only authorized users can access their notes.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h5 className="card-title text-warning">CRUD Operations</h5>
                <p className="card-text">
                  Easily add, edit, delete, and manage notes with a smooth user experience.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h5 className="card-title text-info">Cloud Storage</h5>
                <p className="card-text">
                  Access your notes anytime and anywhere with cloud-based storage.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Developer Section */}
        <div className="text-center mt-5">
          <h3>Developer</h3>

          <p className="lead">
            Developed by <strong>Maulik</strong> using the MERN Stack.
          </p>

          <p className="mx-auto" style={{ maxWidth: "700px" }}>
            This project demonstrates full-stack development including authentication,
            REST APIs, MongoDB database integration, and React frontend.
          </p>
        </div>

      </div>

    </div>
  );
}