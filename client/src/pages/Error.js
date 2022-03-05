import { Link } from 'react-router-dom';
import img from '../assets/images/not-found.svg';

const Error = () => {
  return (
    <div>
      <div>
        <img src={img} alt="Not Found" />
        <h3>Not Found</h3>
        <p>We can't seem to find the page you're looking for</p>
        <Link to="/">Back Home</Link>
      </div>
    </div>
  );
};

export default Error;
