import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './Address.css';

// Fix for Leaflet default icon not appearing in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const Address = () => {
    const navigate = useNavigate();
    const [position, setPosition] = useState([51.505, -0.09]); // Default position: London
    const [loading, setLoading] = useState(false);
    const [addressForm, setAddressForm] = useState({
        street: '',
        city: '',
        state: '',
        zip: '',
        country: ''
    });

    const fetchAddress = async (lat, lng) => {
        setLoading(true);
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
            const data = await response.json();
            
            if (data && data.address) {
                const { address } = data;
                setAddressForm({
                    street: address.road || address.pedestrian || address.suburb || address.neighbourhood || '',
                    city: address.city || address.town || address.village || '',
                    state: address.state || '',
                    zip: address.postcode || '',
                    country: address.country || ''
                });
            }
        } catch (error) {
            console.error('Error fetching address:', error);
        } finally {
            setLoading(false);
        }
    };

    // Helper component to handle map clicks
    const LocationMarker = () => {
        useMapEvents({
            click(e) {
                const { lat, lng } = e.latlng;
                setPosition([lat, lng]);
                fetchAddress(lat, lng);
            },
        });

        return position === null ? null : (
            <Marker position={position} draggable={true} eventHandlers={{
                dragend: (e) => {
                    const marker = e.target;
                    const pos = marker.getLatLng();
                    setPosition([pos.lat, pos.lng]);
                    fetchAddress(pos.lat, pos.lng);
                }
            }} />
        );
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAddressForm(prev => ({ ...prev, [name]: value }));
    };

    const handleConfirm = (e) => {
        e.preventDefault();
        // Navigate to checkout and pass address data
        navigate('/checkout', { state: { address: addressForm, coordinates: position } });
    };

    return (
        <div className="address-container">
            <header className="address-header">
                <h1>Delivery Address</h1>
                <p>Choose your location for a seamless logistics experience</p>
            </header>

            <div className="address-layout">
                <section className="map-section">
                    <MapContainer center={position} zoom={13} scrollWheelZoom={true}>
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
                            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                        />
                        <LocationMarker />
                    </MapContainer>
                </section>

                <aside className="manual-entry-section">
                    <h2>{loading ? 'Fetching address...' : 'Manual Entry'}</h2>
                    <form className="address-form" onSubmit={handleConfirm}>
                        <div className="form-group">
                            <label htmlFor="street">Street Address</label>
                            <input 
                                type="text" 
                                id="street" 
                                name="street" 
                                placeholder="House no. / Street name"
                                value={addressForm.street}
                                onChange={handleInputChange}
                                required 
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="city">City</label>
                                <input 
                                    type="text" 
                                    id="city" 
                                    name="city" 
                                    placeholder="City"
                                    value={addressForm.city}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="state">State</label>
                                <input 
                                    type="text" 
                                    id="state" 
                                    name="state" 
                                    placeholder="State"
                                    value={addressForm.state}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="zip">ZIP / Portal Code</label>
                                <input 
                                    type="text" 
                                    id="zip" 
                                    name="zip" 
                                    placeholder="ZIP Code"
                                    value={addressForm.zip}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="country">Country</label>
                                <input 
                                    type="text" 
                                    id="country" 
                                    name="country" 
                                    placeholder="Country"
                                    value={addressForm.country}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                        </div>

                        <div className="action-buttons">
                            <button type="submit" className="confirm-address-btn">Confirm Delivery Location</button>
                        </div>
                    </form>
                </aside>
            </div>
        </div>
    );
};

export default Address;
