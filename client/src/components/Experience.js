import { FaLocationArrow } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/appContext';
import ExperienceInfo from './ExperienceInfo';
import Wrapper from '../assets/wrappers/Experience';

const Experience = ({
  _id,
  location,
  startDate,
  endDate,
  //   pictures,
  //   notablePlaces,
  //   journalEntry,
  createdAt,
}) => {
  const { setEditExp, deleteExp } = useAppContext();

  console.log(location);
  return (
    <Wrapper>
      <header>
        <div className="main-icon">main icon</div>
        <div className="info">
          <h5>{location}</h5>
          <p>{`${startDate} - ${endDate}`}</p>
        </div>
      </header>
      <div className="content">
        <div className="content-center">
          <ExperienceInfo icon={<FaLocationArrow />} text={location} />
        </div>

        <footer>
          <div className="actions">
            <Link
              to="/add-experience"
              onClick={() => setEditExp(_id)}
              className="btn edit-btn"
            >
              Edit
            </Link>
            <button
              type="button"
              className="btn delete-btn"
              onClick={() => deleteExp(_id)}
            >
              Delete
            </button>
          </div>
        </footer>
      </div>
    </Wrapper>
  );
};

export default Experience;
