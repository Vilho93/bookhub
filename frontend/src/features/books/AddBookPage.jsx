import { useState } from "react";
import bookService from "../../services/bookService";
import "./AddBookPage.css";
import MainLayout from "../../components/layout/MainLayout";

function AddBookPage() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publicationYear, setPublicationYear] = useState("");
  const [language, setLanguage] = useState("");
  const [genre, setGenre] = useState("");
  const [isbn, setIsbn] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title || !author) {
      setMessage("Täytä kirjan nimi ja kirjailija.");
      return;
    }

    try {
      const result = await bookService.createBook({
        title,
        author,
        publication_year: publicationYear ? Number(publicationYear) : null,
        language,
        genre,
        isbn,
        cover_image: coverImage,
      });

      setMessage(result.message);

      setTitle("");
      setAuthor("");
      setPublicationYear("");
      setLanguage("");
      setGenre("");
      setIsbn("");
      setCoverImage("");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <MainLayout>
      <div className="add-book-page">
        <div className="add-book-box">
          <h1 className="add-book-title">LISÄÄ KIRJA</h1>

          <form onSubmit={handleSubmit}>
            <label>Kirjan nimi *</label>

            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label>Kirjailija *</label>

            <input
              id="author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />

            <label>Kieli</label>

            <input
              type="text"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            />

            <label>Julkaisuvuosi</label>

            <input
              id="publicationYear"
              type="number"
              value={publicationYear}
              onChange={(e) => setPublicationYear(e.target.value)}
            />

            <label>ISBN</label>

            <input
              id="isbn"
              type="text"
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
            />

            <label>Genre</label>

            <input
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
            />

            <label>Kansikuvan URL</label>

            <input
              id="coverImage"
              type="text"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://example.com/book.jpg"
            />

            {coverImage && (
              <img
                src={coverImage}
                alt="Kansikuva"
                style={{
                  width: "150px",
                  marginTop: "10px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                  display: "block",
                }}
              />
            )}

            <button type="submit">LISÄÄ KIRJA</button>
          </form>

          {message && <p className="add-book-message">{message}</p>}
        </div>
      </div>
    </MainLayout>
  );
}

export default AddBookPage;
