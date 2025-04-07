import React, { useState, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker, Autocomplete } from '@react-google-maps/api';

const DeliveryAddressForm = ({ onAddressSelect = () => {} }) => {
  const [address, setAddress] = useState('');
  const [center, setCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [markerPosition, setMarkerPosition] = useState(null);
  const [autocomplete, setAutocomplete] = useState(null);
  const [addressDetails, setAddressDetails] = useState({
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    coordinates: null
  });

  const mapContainerStyle = {
    width: '100%',
    height: '400px',
    borderRadius: '12px',
    border: '1px solid #e5e7eb'
  };

  // Update parent component when address changes
  useEffect(() => {
    if (addressDetails.coordinates) {
      onAddressSelect({
        street: addressDetails.street,
        city: addressDetails.city,
        state: addressDetails.state,
        zipcode: addressDetails.zipcode,
        country: addressDetails.country,
        latitude: addressDetails.coordinates.lat,
        longitude: addressDetails.coordinates.lng
      });
    }
  }, [addressDetails]);

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      if (place.geometry) {
        const location = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng()
        };
        setCenter(location);
        setMarkerPosition(location);
        setAddress(place.formatted_address);

        // Extract address components
        let street = '', city = '', state = '', zipcode = '', country = '';
        place.address_components.forEach(component => {
          const types = component.types;
          if (types.includes('street_number') || types.includes('route')) {
            street += component.long_name + ' ';
          }
          if (types.includes('locality')) city = component.long_name;
          if (types.includes('administrative_area_level_1')) state = component.long_name;
          if (types.includes('postal_code')) zipcode = component.long_name;
          if (types.includes('country')) country = component.long_name;
        });

        setAddressDetails({
          street: street.trim(),
          city,
          state,
          zipcode,
          country,
          coordinates: location
        });
      }
    }
  };

  const onMarkerDragEnd = (event) => {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();
    setMarkerPosition({ lat, lng });
    
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location: { lat, lng } }, (results, status) => {
      if (status === 'OK' && results[0]) {
        setAddress(results[0].formatted_address);
        
        // Update address details from geocoding result
        results[0].address_components.forEach(component => {
          const types = component.types;
          if (types.includes('street_number') || types.includes('route')) {
            setAddressDetails(prev => ({
              ...prev,
              street: (prev.street + ' ' + component.long_name).trim()
            }));
          }
          if (types.includes('locality')) {
            setAddressDetails(prev => ({ ...prev, city: component.long_name }));
          }
          if (types.includes('administrative_area_level_1')) {
            setAddressDetails(prev => ({ ...prev, state: component.long_name }));
          }
          if (types.includes('postal_code')) {
            setAddressDetails(prev => ({ ...prev, zipcode: component.long_name }));
          }
          if (types.includes('country')) {
            setAddressDetails(prev => ({ ...prev, country: component.long_name }));
          }
        });
        
        setAddressDetails(prev => ({
          ...prev,
          coordinates: { lat, lng }
        }));
      }
    });
  };

  const onLoadAutocomplete = (autocomplete) => {
    console.log("Autocomplete loaded:", autocomplete);
    setAutocomplete(autocomplete);
  };

  const onLoadMap = (map) => {
    console.log("Map loaded:", map);
  };

  // Add this handler for the form submit
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent form submission
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
        <div className="relative">
          <LoadScript 
            googleMapsApiKey="YourAPI"
            libraries={["places"]}
          >
            {/* Wrap the Autocomplete in a form with onSubmit handler */}
            <form onSubmit={handleSubmit}>
              <Autocomplete
                onLoad={onLoadAutocomplete}
                onPlaceChanged={onPlaceChanged}
              >
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                  placeholder="Search for your delivery address..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  // Add this to prevent form submission on Enter
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                />
              </Autocomplete>
            </form>

            <div className="mt-4">
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={15}
                onClick={(e) => onMarkerDragEnd(e)}
                onLoad={onLoadMap}
              >
                {markerPosition && (
                  <Marker
                    position={markerPosition}
                    draggable={true}
                    onDragEnd={onMarkerDragEnd}
                  />
                )}
              </GoogleMap>
            </div>
          </LoadScript>
        </div>

        <div className="text-sm text-gray-500">
          <p>Selected Address: {address}</p>
          {markerPosition && (
            <p>
              Coordinates: {markerPosition.lat.toFixed(6)}, {markerPosition.lng.toFixed(6)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeliveryAddressForm;