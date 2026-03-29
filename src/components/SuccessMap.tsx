import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const texasLocations = [
  { lat: 30.2672, lng: -97.7431, label: "Austin HQ" },
  { lat: 29.7604, lng: -95.3698, label: "Houston" },
  { lat: 32.7767, lng: -96.7970, label: "Dallas" },
  { lat: 29.4241, lng: -98.4936, label: "San Antonio" },
  { lat: 30.5083, lng: -97.6789, label: "Round Rock" },
  { lat: 30.3500, lng: -97.8400, label: "Cedar Park" },
  { lat: 31.9686, lng: -99.9018, label: "Abilene" },
  { lat: 33.2148, lng: -97.1331, label: "Denton" },
  { lat: 32.7357, lng: -97.1081, label: "Arlington" },
  { lat: 32.7555, lng: -97.3308, label: "Fort Worth" },
  { lat: 33.0198, lng: -96.6989, label: "Plano" },
  { lat: 30.0800, lng: -97.3400, label: "Kyle" },
  { lat: 30.6280, lng: -96.3344, label: "Bryan" },
  { lat: 31.5493, lng: -97.1467, label: "Waco" },
  { lat: 29.8833, lng: -97.9414, label: "San Marcos" },
  { lat: 30.0500, lng: -99.1400, label: "Kerrville" },
  { lat: 26.2034, lng: -98.2300, label: "McAllen" },
  { lat: 27.8006, lng: -97.3964, label: "Corpus Christi" },
  { lat: 31.7619, lng: -106.4850, label: "El Paso" },
  { lat: 33.9137, lng: -98.4934, label: "Wichita Falls" },
  { lat: 30.0849, lng: -97.8614, label: "Buda" },
  { lat: 29.5300, lng: -98.5800, label: "Leon Valley" },
  { lat: 30.4800, lng: -97.8100, label: "Leander" },
  { lat: 33.1960, lng: -97.7731, label: "Decatur" },
  { lat: 30.5400, lng: -97.5500, label: "Hutto" },
  { lat: 32.3513, lng: -95.3011, label: "Tyler" },
  { lat: 31.3271, lng: -94.7285, label: "Nacogdoches" },
  { lat: 30.4500, lng: -97.0700, label: "Elgin" },
  { lat: 31.1171, lng: -97.7278, label: "Killeen" },
  { lat: 31.0982, lng: -97.3428, label: "Temple" },
  { lat: 30.7200, lng: -97.2500, label: "Taylor" },
  { lat: 29.4630, lng: -98.5250, label: "Alamo Heights" },
  { lat: 30.6500, lng: -97.6800, label: "Georgetown" },
  { lat: 33.0837, lng: -96.8312, label: "Allen" },
  { lat: 32.9612, lng: -96.9900, label: "Carrollton" },
  { lat: 32.6870, lng: -97.0970, label: "Mansfield" },
  { lat: 32.9483, lng: -96.7299, label: "Richardson" },
  { lat: 32.8143, lng: -96.9489, label: "Irving" },
  { lat: 32.5007, lng: -94.7405, label: "Longview" },
  { lat: 33.1580, lng: -96.1089, label: "Greenville" },
  { lat: 26.1906, lng: -97.6961, label: "Brownsville" },
  { lat: 26.3017, lng: -98.1633, label: "Edinburg" },
  { lat: 25.9017, lng: -97.4975, label: "South Padre" },
  { lat: 30.0686, lng: -99.7867, label: "Fredericksburg" },
  { lat: 29.5600, lng: -98.2700, label: "New Braunfels" },
  { lat: 30.1669, lng: -96.3977, label: "Brenham" },
  { lat: 29.7030, lng: -95.5469, label: "Bellaire" },
  { lat: 29.6911, lng: -95.2091, label: "Pasadena" },
  { lat: 29.9843, lng: -95.3414, label: "Spring" },
  { lat: 29.5419, lng: -95.0213, label: "League City" },
  { lat: 29.3013, lng: -94.7977, label: "Galveston" },
  { lat: 29.7350, lng: -95.6160, label: "Katy" },
  { lat: 30.0799, lng: -95.4172, label: "The Woodlands" },
  { lat: 29.6197, lng: -95.6349, label: "Sugar Land" },
  { lat: 29.5827, lng: -95.1694, label: "Friendswood" },
  { lat: 30.1127, lng: -95.6350, label: "Tomball" },
  { lat: 32.2449, lng: -97.7886, label: "Granbury" },
  { lat: 32.6614, lng: -97.4170, label: "Burleson" },
  { lat: 32.9290, lng: -97.1431, label: "Grapevine" },
  { lat: 33.0423, lng: -96.9944, label: "Frisco" },
  { lat: 33.2079, lng: -96.6250, label: "McKinney" },
  { lat: 33.0801, lng: -97.5458, label: "Weatherford" },
  { lat: 35.2225, lng: -101.8313, label: "Amarillo" },
  { lat: 33.5778, lng: -101.8552, label: "Lubbock" },
  { lat: 31.4505, lng: -100.4370, label: "San Angelo" },
  { lat: 27.5006, lng: -99.5075, label: "Laredo" },
  { lat: 32.4543, lng: -100.4171, label: "Sweetwater" },
  { lat: 30.0457, lng: -94.1185, label: "Beaumont" },
  { lat: 30.3074, lng: -97.7559, label: "West Lake Hills" },
  { lat: 29.4580, lng: -98.6260, label: "Helotes" },
];

const customIcon = new L.DivIcon({
  className: 'custom-leaflet-icon',
  html: `<div style="width: 16px; height: 16px; background-color: #d4a017; border: 2px solid #ffffff; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -8]
});

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

// Internal styles for the dark popup logic 
const leafletPopupStyles = `
  .leaflet-popup-content-wrapper {
    background-color: #1a1a1a !important;
    color: white !important;
    border-radius: 8px !important;
    padding: 2px !important;
    box-shadow: 0 10px 15px -3px rgba(0,0,0,0.5) !important;
  }
  .leaflet-popup-tip {
    background-color: #1a1a1a !important;
  }
  .leaflet-popup-content {
    font-family: 'Space Grotesk', sans-serif !important;
    font-weight: 700 !important;
    font-size: 13px !important;
    text-transform: uppercase !important;
    letter-spacing: 0.05em !important;
    margin: 8px 12px !important;
  }
  .leaflet-container {
    background-color: #1a1a1a !important;
  }
`;

export const SuccessMap = () => {
  const [addressMap, setAddressMap] = useState<Record<string, string>>({});

  const fetchAddress = async (lat: number, lng: number, label: string) => {
    if (addressMap[label]) return; // Already fetched
    try {
      // Free nominatim OSM reverse geocoding API
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
      const data = await res.json();
      if (data && data.address) {
        const addr = data.address;
        const street = [addr.house_number, addr.road].filter(Boolean).join(' ');
        const city = addr.city || addr.town || addr.village || addr.suburb || '';
        const formatted = street ? `${street}${city ? `, ${city}` : ''}` : (data.display_name || "Address Unknown").split(',').slice(0, 2).join(',');
        setAddressMap(prev => ({ ...prev, [label]: formatted }));
      } else if (data && data.display_name) {
        const parts = data.display_name.split(',');
        const conciseAddress = parts.slice(0, 2).join(',').trim();
        setAddressMap(prev => ({ ...prev, [label]: conciseAddress }));
      }
    } catch (e) {
      console.error("Reverse geocoding failed", e);
      setAddressMap(prev => ({ ...prev, [label]: "ADDRESS NOT FOUND" }));
    }
  };

  return (
    <section className="py-24 px-4">
      <style>{leafletPopupStyles}</style>
      <motion.div
        className="max-w-7xl mx-auto space-y-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
      >
        <motion.div className="text-center space-y-4" variants={fadeInUp}>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
            <span className="text-white">Success</span>{' '}
            <span className="text-amber">Map</span>
          </h2>
          <p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase">70 high-precision jobs completed across Texas.</p>
        </motion.div>

        <motion.div
          className="w-full h-[400px] md:h-[500px] rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/5 bg-[#1a1a1a] relative z-0"
          variants={fadeInUp}
        >
          <MapContainer
            center={[31.0, -99.0]}
            zoom={6}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
            attributionControl={false}
          >
            {/* 
               Dark Matter tile layer by CartoDB (Free and looks amazing in Dark Mode).
            */}
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {texasLocations.map((loc, idx) => (
              <Marker
                key={idx}
                position={[loc.lat, loc.lng]}
                icon={customIcon}
                eventHandlers={{
                  click: () => {
                    fetchAddress(loc.lat, loc.lng, loc.label);
                  },
                }}
              >
                <Popup>
                  {addressMap[loc.label] ? addressMap[loc.label] : "FETCHING ADDRESS..."}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </motion.div>
      </motion.div>
    </section>
  );
};
