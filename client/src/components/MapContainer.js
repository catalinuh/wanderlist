import { useEffect } from 'react';

import { useAppContext } from '../context/appContext';
import Map from './Map';
import styles from '../utils/mapStyles';
import Wrapper from '../assets/wrappers/MapContainer';

const MapContainer = () => {
  const { experiences, getExps } = useAppContext();

  // useEffect(() => {
  //   getExps();
  //   // eslint-disable-next-line
  // }, [experiences]);

  return (
    <Wrapper>
      <Map
        center={{
          lat: 59.95,
          lng: 30.33,
        }}
        zoom={-10}
        styles={styles}
      />
      <h2>
        You've traveled {experiences.length} time
        {experiences.length === 1 ? '' : 's'}
      </h2>
    </Wrapper>
  );
};

export default MapContainer;
