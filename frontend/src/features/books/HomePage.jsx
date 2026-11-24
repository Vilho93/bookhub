import MainLayout
  from "../../components/layout/MainLayout";

import "./HomePage.css";

function HomePage() {

  const username =
    localStorage.getItem(
      "bookhubUser"
    );

  return (
    <MainLayout>

      <div className="home-page">

        <div className="home-content">

          <h1 className="home-title">
            Tervetuloa takaisin
          </h1>

          <p className="home-subtitle">

            {username ? (
              <>
                Mukava nähdä sinut taas{" "}
                <span className="home-username">
                  {username}
                </span>
                !
              </>
            ) : (
              "Mukava nähdä sinut taas!"
            )}

          </p>

        </div>

      </div>

    </MainLayout>
  );
}

export default HomePage;