import { useAppContext } from '../context/appContext';
import Logo from './Logo';
import NavLinks from './NavLinks';
import Wrapper from '../assets/wrappers/BigSidebar';

const BigSidebar = () => {
  const { showSidebar } = useAppContext();

  return (
    <Wrapper
      className={
        showSidebar ? 'sidebar-container' : 'sidebar-container show-sidebar'
      }
    >
      <div className="content">
        <header>
          <Logo />
        </header>
        <NavLinks />
      </div>
    </Wrapper>
  );
};

export default BigSidebar;
