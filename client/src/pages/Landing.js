import { Link } from 'react-router-dom';
import main from '../assets/images/main.svg';
import Logo from '../components/Logo';
import Wrapper from '../assets/wrappers/LandingPage';

const Landing = () => {
  return (
    <Wrapper>
      <nav>
        <Logo />
      </nav>
      <div className="container page">
        {/* Info */}
        <div className="info">
          <h3 className="word">wanderlust</h3>
          <h4 className="word">/ˈwändərˌləst/</h4>
          <p className="definition">
            <i>noun</i> a strong desire to travel.
          </p>

          <h3 className="word">wanderlist</h3>
          <h4 className="word">/ˈwändərˌlist/</h4>
          <p className="definition">
            <i>noun</i> A place where you can record all of your favorite
            traveling experiences!
          </p>
          <Link to="/register" className="btn btn-hero">
            Login/Register
          </Link>
        </div>
        <img src={main} alt="job hunt" className="img main-img" />
      </div>
    </Wrapper>
  );
};

export default Landing;
