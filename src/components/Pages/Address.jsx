import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './Address.css';

// Fix for Leaflet default icon not appearing in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const LocationMarker = ({ position, onSelectPosition }) => {
    useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;
            onSelectPosition(lat, lng);
        },
    });

    return position === null ? null : (
        <Marker
            position={position}
            draggable={true}
            eventHandlers={{
                dragend: (e) => {
                    const pos = e.target.getLatLng();
                    onSelectPosition(pos.lat, pos.lng);
                }
            }}
        />
    );
};

const Address = ({ cartItems = [], savedDelivery, onSaveDelivery }) => {
    const navigate = useNavigate();
    const [position, setPosition] = useState(
        () => savedDelivery?.coordinates || [51.505, -0.09]
    );
    const [loading, setLoading] = useState(false);
    const [geocodeError, setGeocodeError] = useState('');
    const [addressForm, setAddressForm] = useState(
        () => savedDelivery?.address || {
            street: '',
            city: '',
            state: '',
            zip: '',
            country: ''
        }
    );

    useEffect(() => {
        if (cartItems.length === 0) {
            navigate('/cart', { replace: true });
        }
    }, [cartItems.length, navigate]);

    const fetchAddress = async (lat, lng) => {
        setLoading(true);
        setGeocodeError('');
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
            );
            if (!response.ok) {
                throw new Error(`Geocoding failed (${response.status})`);
            }
            const data = await response.json();

            if (data && data.address) {
                const { address } = data;
                setAddressForm({
                    street: address.road || address.pedestrian || address.suburb || address.neighbourhood || '',
                    city: address.city || address.town || address.village || address.county || '',
                    state: address.state || address.region || '',
                    zip: address.postcode || '',
                    country: address.country || ''
                });
            } else {
                setGeocodeError('No street details found for that pin. Please complete the fields manually.');
            }
        } catch {
            setGeocodeError('Unable to look up that location automatically. Please enter your address manually.');
        } finally {
            setLoading(false);
        }
    };

    const handleSelectPosition = (lat, lng) => {
        setPosition([lat, lng]);
        fetchAddress(lat, lng);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAddressForm(prev => ({ ...prev, [name]: value }));
    };

    const handleConfirm = (e) => {
        e.preventDefault();
        const delivery = { address: addressForm, coordinates: position };
        onSaveDelivery?.(delivery);
        navigate('/checkout', { state: delivery });
    };

    if (cartItems.length === 0) return null;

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
                        <LocationMarker position={position} onSelectPosition={handleSelectPosition} />
                    </MapContainer>
                </section>

                <aside className="manual-entry-section">
                    <h2>{loading ? 'Fetching address...' : 'Manual Entry'}</h2>
                    {geocodeError && <p className="geocode-error" role="status">{geocodeError}</p>}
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
                                <label htmlFor="zip">ZIP / Postal Code</label>
                                <input
                                    type="text"
                                    id="zip"
                                    name="zip"
                                    placeholder="Postal Code"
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
