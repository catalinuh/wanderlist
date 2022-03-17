import moment from 'moment';
import { FaLocationArrow } from 'react-icons/fa';
import { AiFillPicture } from 'react-icons/ai';
import { GiStoneTower } from 'react-icons/gi';
import { IoIosJournal } from 'react-icons/io';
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
  const handleClick = () => {
    console.log('u clicked experience!', _id);
  };

  const { setEditExp, deleteExp } = useAppContext();
  return (
    <Wrapper>
      <header>
        <div className="main-icon">
          <Link
            to={`/all-experiences/${_id}`}
            className="main-icon"
            onClick={handleClick}
            state={{ _id }}
          >
            {location.charAt(0)}
          </Link>
        </div>
        <div className="info">
          <h5>
            <Link
              to={`/all-experiences/${_id}`}
              className="single-exp"
              onClick={handleClick}
              state={{ _id }}
            >
              {location}
            </Link>
          </h5>
          <p>{`${moment(startDate).format('MMM Do, YYYY')} - ${moment(
            endDate
          ).format('MMM Do, YYYY')}`}</p>
        </div>
      </header>
      <div className="content">
        <div className="content-center">
          <ExperienceInfo icon={<FaLocationArrow />} text={location} />
          <ExperienceInfo icon={<AiFillPicture />} text={'Pictures'} />
          <ExperienceInfo icon={<GiStoneTower />} text={'Notable Places'} />
          <ExperienceInfo icon={<IoIosJournal />} text={'Journal Entry'} />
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
