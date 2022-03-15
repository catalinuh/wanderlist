import { FaLocationArrow } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/appContext';
import ExperienceInfo from './ExperienceInfo';

const Experience = ({
  _id,
  experienceLocation,
  startDate,
  endDate,
  //   pictures,
  //   notablePlaces,
  //   journalEntry,
  createdAt,
}) => {
  const { setEditExp, deleteExp } = useAppContext();

  console.log(experienceLocation);
  return (
    <div>
      <header>
        <div className="main-icon">main icon</div>
        <div className="info">
          <h5>{experienceLocation}</h5>
          <p>{`${startDate} - ${endDate}`}</p>
        </div>
      </header>
      <div className="content">
        <div className="content-center">
          <ExperienceInfo
            icon={<FaLocationArrow />}
            text={experienceLocation}
          />
        </div>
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
  );
};

export default Experience;
