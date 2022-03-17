import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Book from '../../components/Book';
import { useAppContext } from '../../context/appContext';

const SingleExp = () => {
  const { getSingleExp, experience } = useAppContext();
  const location = useLocation();
  const id = location.state._id;

  useEffect(() => {
    getSingleExp(id);
    // eslint-disable-next-line
  }, []);

  return (
    <div>
      <Book experience={experience} />
    </div>
  );
};

export default SingleExp;
