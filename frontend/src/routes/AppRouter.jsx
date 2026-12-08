// Sovelluksen reititys: määrittää, mikä sivu näytetään missäkin osoitteessa
// Haetaan React Routerin työkalut
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Haetaan sivukomponentit features-kansiosta
import HomePage from "../features/books/HomePage";
import LoginPage from "../features/auth/LoginPage";
import RegisterPage from "../features/auth/RegisterPage";
import BookListPage from "../features/books/BookListPage";
import BookDetailsPage from "../features/books/BookDetailsPage";
import AddBookPage from "../features/books/AddBookPage";
import ProfilePage from "../features/profile/ProfilePage";
import SettingsPage from "../features/settings/SettingsPage";
import PrivacyPolicy from "./PrivacyPolicy";

function AppRouter() {
  return (
    // BrowserRouter seuraa selaimen osoiteriviä
    <BrowserRouter>
    {/* Routes valitsee osoitteen perusteella oikean sivun */}
    <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Kirjat: haku, yksittäisen kirjan sivu ja kirjan lisäys */}
        <Route path="/books" element={<BookListPage />} />

        {/* id = kirjan tunniste, esim. /books/5 näyttää kirjan numero 5 */}
        <Route path="/books/:id" element={<BookDetailsPage />} />
        <Route path="/add-book" element={<AddBookPage />} />

        {/* Käyttäjän profiili ja asetukset */}
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        {/* Tietosuojaseloste */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    </Routes>
    </BrowserRouter>
      );
}
// Viedään komponentti jotta App.jsx voi käyttää sitä
export default AppRouter;