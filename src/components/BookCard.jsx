import "./BookCard.css";

 

const BookCard = ({ book, onFavorite }) => {

  return (

    <div className="book-card">

      <img src={book.coverImage} alt={book.title} className="book-image" />

      <div className="book-details">

        <h3>{book.title}</h3>

        <p><strong>Author:</strong> {book.author}</p>

        <p><strong>Year:</strong> {book.year}</p>

        <p><strong>Genre:</strong> {book.genre}</p>

        <p>{book.description}</p>

        {onFavorite && (

          <button onClick={() => onFavorite(book.id)}>Add to Favorites</button>

        )}

      </div>

    </div>

  );

};

 

export default BookCard;

 