import { Link } from 'react-router-dom';
import main from '../assets/images/main.svg';
import Logo from '../components/Logo';
import Wrapper from '../assets/wrappers/LandingPage';

const Landing = () => {
  return (
    <Wrapper classN me="landing" id="landing">
      <nav>
        <Logo />
      </nav>
      <div className="container page">
        {/* Info */}
        <div className="info">
          <h3 className="word">wanderlust</h3>
          <span>
            <i>noun</i>
          </span>

          <h5 className="word">wan·​der·​lust | /ˈwändərˌləst/</h5>
          <p className="definition">
            <i>noun</i>
            <br />A strong desire to travel.
          </p>

          <h3 className="word">wanderlist</h3>
          <h5 className="word">wan·​der·​list | /ˈwändərˌlist/</h5>
          <p className="definition">
            <i>noun</i>
            <br />
            Your very own virtual journal where you can record all of your
            favorite traveling experiences!
          </p>
          <Link to="/register" className="btn btn-hero">
            Login/Register
          </Link>
        </div>
        <img src={main} alt="woman on an adventure" className="img main-img" />
      </div>
    </Wrapper>
  );
};

export default Landing;
