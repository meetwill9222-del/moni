import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default icon issue in react-leaflet (optional but recommended)
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const IPhoneFrame = ({ children }) => {
  return (
    <div className="relative w-[375px] h-[720px] bg-black rounded-[60px] shadow-xl mx-auto p-6">
      {/* Notch */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[150px] h-[30px] bg-gray-900 rounded-b-[30px] z-10 flex justify-center items-center space-x-2">
        <div className="w-12 h-2 bg-gray-700 rounded-full"></div> {/* speaker */}
        <div className="w-4 h-4 bg-gray-700 rounded-full"></div>   {/* camera */}
      </div>

      {/* Screen */}
      <div className="absolute top-14 left-6 right-6 bottom-6 bg-gray-900 rounded-3xl overflow-hidden shadow-inner flex flex-col">
        {children}
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-gray-700 rounded-full"></div>
    </div>
  );
};

const LocationsMap = ({ locations = [], selectedClientId }) => {
  // Filter by clientId if selected
  const filteredLocations = selectedClientId
    ? locations.filter(loc => String(loc.clientId) === String(selectedClientId))
    : locations;

  // Default map center - fallback to first location or [0,0]
  const center = filteredLocations.length
    ? [filteredLocations[0].lat, filteredLocations[0].long]
    : [0, 0];

  return (
    <IPhoneFrame>
      {/* iPhone top bar */}
      <div className="h-10 bg-gray-800 text-white flex items-center justify-between px-4 font-semibold border-b border-gray-700">
        <span>Locations Map</span>
      </div>

      {/* Map container */}
      <div className="flex-1">
        <MapContainer
          center={center}
          zoom={12}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {filteredLocations.map((loc, i) => (
            <Marker key={i} position={[loc.lat, loc.long]}>
              <Popup>
                <div>
                  <strong>{loc.clientName || `Client ${loc.clientId}`}</strong><br />
                  Lat: {loc.lat.toFixed(5)}, Long: {loc.long.toFixed(5)}<br />
                  Last updated: {new Date(loc.last_used).toLocaleString()}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </IPhoneFrame>
  );
};

export default LocationsMap;
