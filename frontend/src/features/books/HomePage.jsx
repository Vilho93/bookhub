import MainLayout from "../../components/layout/MainLayout";
import booksImage from "../../assets/books.jpg";
import "./HomePage.css";
import { Link } from "react-router-dom";

function HomePage() {
  const username = localStorage.getItem("bookhubUser");

  return (
    <MainLayout>
      <div className="home-page">
        <div className="home-content">
          <h1 className="home-title">Tervetuloa takaisin</h1>

          <p className="home-subtitle">
            {username ? (
              <>
                Mukava nähdä sinut taas{" "}
                <span className="home-username">{username}</span>!
              </>
            ) : (
              "Mukava nähdä sinut taas!"
            )}
          </p>
          <img src={booksImage} alt="BookHub" className="home-image" />
        </div>  
        <div className="privacy-link">
          <Link to="/privacy-policy">
           Tietosuojaseloste
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}

export default HomePage;
