import HTMLFlipBook from 'react-pageflip';
import moment from 'moment';
import Wrapper from '../assets/wrappers/Book';

const Book = ({ experience }) => {
  console.log(experience);
  const {
    location,
    startDate,
    endDate,
    pictures,
    notablePlaces,
    journalEntry,
  } = experience;
  return (
    <Wrapper>
      <header>
        <h2>My Time in {experience.location}</h2>
      </header>
      <p className="instructions">
        Click and drag, or simply click the left or right side of the page to
        turn the page!
      </p>
      <div className="book-container">
        <HTMLFlipBook width={300} height={500} className="book">
          <div className="page">
            <h3>{location}</h3>
            <p>{`${moment(startDate).format('MMM Do, YYYY')} - ${moment(
              endDate
            ).format('MMM Do, YYYY')}`}</p>
          </div>
          <div className="page">
            <h3>Pictures</h3>
            {pictures}
          </div>
          <div className="page">
            <h3>Notable Places</h3>
            {notablePlaces}
          </div>
          <div className="page">
            <h3>Thoughts</h3>
            {journalEntry}
          </div>
          <div className="page">
            <h1>End</h1>
          </div>
        </HTMLFlipBook>
      </div>
    </Wrapper>
  );
};

export default Book;
