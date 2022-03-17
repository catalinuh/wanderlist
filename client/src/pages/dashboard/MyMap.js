import { useEffect } from 'react';
import { useAppContext } from '../../context/appContext';
import { MapContainer, Loading } from '../../components';

const Stats = () => {
  const { showStats, isLoading } = useAppContext();

  useEffect(() => {
    showStats();
    // eslint-disable-next-line
  }, []);

  if (isLoading) return <Loading center />;

  return (
    <>
      <MapContainer />
    </>
  );
};

export default Stats;
