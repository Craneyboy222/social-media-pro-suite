import React from 'react';
import PropTypes from 'prop-types';

// Assuming a Map library like Leaflet
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

interface MapProps {
  center: [number, number];
  zoom: number;
  markers?: { position: [number, number]; label: string; }[];
  className?: string;
}

const Map: React.FC<MapProps> = ({ center, zoom, markers, className }) => {
  return (
    <MapContainer center={center} zoom={zoom} className={`h-64 ${className}`} aria-label="map">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; <a href='http://osm.org/copyright'>OpenStreetMap</a> contributors"
      />
      {markers && markers.map((marker, idx) => (
        <Marker key={idx} position={marker.position}>
          <Popup>{marker.label}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

Map.propTypes = {
  center: PropTypes.arrayOf(PropTypes.number).isRequired,
  zoom: PropTypes.number.isRequired,
  markers: PropTypes.arrayOf(PropTypes.shape({
    position: PropTypes.arrayOf(PropTypes.number).isRequired,
    label: PropTypes.string.isRequired
  })),
  className: PropTypes.string
};

export default Map;
