import { useAppContext } from '../context/appContext';
import StatItem from './StatItem';
import {
  FaSuitcaseRolling,
  FaCalendar,
  FaBug,
  FaCalendarCheck,
} from 'react-icons/fa';
import Wrapper from '../assets/wrappers/StatsContainer';

const StatsContainer = () => {
  const { stats } = useAppContext();
  return (
    <Wrapper>
      <StatItem />
    </Wrapper>
  );
};

export default StatsContainer;
