import GoogleMapReact from 'google-map-react';

const Map = ({ center, zoom, styles }) => {
  return (
    <div style={{ height: '60vh', width: '100%' }}>
      <GoogleMapReact
        bootstrapURLKeys={{ key: 'AIzaSyB7SJ44dmUXeDif9KvCCzgC3on4svNBUzI' }}
        defaultCenter={center}
        defaultZoom={zoom}
        defaultOptions={{ styles: styles }}
        gestureHandling={'greedy'}
      ></GoogleMapReact>
    </div>
  );
};

export default Map;
