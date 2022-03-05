import { Link } from 'react-router-dom';
import main from '../assets/images/main.svg';
import Logo from '../components/Logo';

const Landing = () => {
  return (
    <div>
      <nav>
        <Logo />
      </nav>
      <div className="container page">
        {/* Info */}
        <div className="info">
          <h1>
            job <span>tracking</span> app
          </h1>
          <p>
            Labrador concept is bang on, but can we look at a better execution,
            so we don't need a contract, do we so we don't need a backup, it
            never goes down!. Could you do an actual logo instead of a font
            doing some work for us "pro bono" will really add to your portfolio
            i promise concept is bang on, but can we look at a better execution.
            We exceed the clients' expectations you might wanna give it another
            shot can you help me out? you will get a lot of free exposure doing
            this just do what you think.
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
