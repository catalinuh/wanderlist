import { Link } from 'react-router-dom';
import main from '../assets/images/main.svg';
import Logo from '../components/Logo';
// import Wrapper from '../assets/wrappers';

const Landing = () => {
  return (
    <div>
      <nav>
        <Logo />
      </nav>
      <div className="container page">
        {/* Info */}
        <div className="info">
          <h3>wanderlust</h3>
          <h4>/ˈwändərˌləst/</h4>
          <p>
            <i>noun</i> a strong desire to travel.
          </p>

          <h3>wanderlist</h3>
          <h4>/ˈwändərˌlist/</h4>
          <p>
            <i>noun</i> A place where you can record all of your favorite
            traveling experiences!
          </p>
          <Link to="/register" className="btn btn-hero">
            Login/Register
          </Link>
        </div>
        <img src={main} alt="job hunt" className="img main-img" />
      </div>
    </div>
  );
};

export default Landing;
