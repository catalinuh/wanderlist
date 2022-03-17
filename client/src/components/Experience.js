import moment from 'moment';
import { FaLocationArrow } from 'react-icons/fa';
import { AiFillPicture } from 'react-icons/ai';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/appContext';
import ExperienceInfo from './ExperienceInfo';
import Wrapper from '../assets/wrappers/Experience';
const Experience = ({
  _id,
  location,
  startDate,
  endDate,
  pictures,
  notablePlaces,
  journalEntry,
}) => {
  const { setEditExp, deleteExp } = useAppContext();
  return (
    <Wrapper>
      <header>
        <div className="main-icon">{location.charAt(0)}</div>
        <div className="info">
          <h5>{location}</h5>
          <p>{`${moment(startDate).format('MMM Do, YYYY')} - ${moment(
            endDate
          ).format('MMM Do, YYYY')}`}</p>
        </div>
      </header>
      <div className="content">
        <div className="content-center">
          <ExperienceInfo icon={<FaLocationArrow />} text={location} />
          <ExperienceInfo icon={<AiFillPicture />} text={pictures} />
          <ExperienceInfo icon={<AiFillPicture />} text={notablePlaces} />
          <ExperienceInfo icon={<AiFillPicture />} text={journalEntry} />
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
