

import MainLayout from "../components/layout/MainLayout";

function PrivacyPolicy() {
  return (
    <MainLayout>
      <div className="container">

      <h1>Tietosuojaseloste</h1>

      <p>
        Tämä tietosuojaseloste kuvaa, miten BookHub käsittelee
        käyttäjien henkilötietoja.
      </p>

      <h2>1. Rekisterinpitäjä</h2>
      <p>BookHub-projektin kehitystiimi:
        Wajdi Jouini, Emmiina Mäkelä,
        Sari Jylhä-Ollila, Ville Sarajärvi
        ja Joonas Oksanen </p>

      <h2>2. Kerättävät tiedot</h2>
      <ul>
        <li>Käyttäjätunnus</li>
        <li>Sähköpostiosoite</li>
        <li>Kirja-arvostelut</li>
        <li>Kommentit</li>
        <li>Lukemisen seurannan tiedot</li>
      </ul>

      <h2>3. Tietojen käyttötarkoitus</h2>
      <p>
        Tietoja käytetään käyttäjätilien hallintaan,
        kirjautumiseen sekä käyttäjien luoman sisällön
        näyttämiseen palvelussa.
      </p>

      <h2>4. Tietojen säilytys</h2>
      <p>
        Tietoja säilytetään niin kauan kuin käyttäjätili on
        aktiivinen tai kunnes käyttäjä pyytää tietojen poistamista.
      </p>

      <h2>5. Tietojen suojaus</h2>
      <p>
        BookHub pyrkii suojaamaan käyttäjätiedot asianmukaisin
        teknisin ja organisatorisin keinoin.
      </p>

      <h2>6. Käyttäjän oikeudet</h2>
      <p>
        Käyttäjällä on oikeus tarkastaa omat tietonsa,
        pyytää virheellisten tietojen korjaamista sekä
        pyytää henkilötietojensa poistamista.
      </p>

      <h2>7. Yhteystiedot</h2>
      <p>
        Tietosuojaan liittyvissä kysymyksissä voit ottaa yhteyttä
        BookHubin kehitystiimiin GitLab-projektin kautta.
      </p>
    </div>
    </MainLayout>
  );
}

export default PrivacyPolicy;