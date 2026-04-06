import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { destinations } from "@/data/vehicles";

// Fix leaflet default marker icons
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

interface DestinationMapProps {
  selectedLocation?: string;
  className?: string;
}

const DestinationMap = ({ selectedLocation, className = "" }: DestinationMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const dest = destinations.find((d) => d.name === selectedLocation) || destinations[0];

    const map = L.map(mapRef.current, {
      scrollWheelZoom: false,
    }).setView([dest.lat, dest.lng], selectedLocation ? 12 : 5);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    destinations.forEach((d) => {
      L.marker([d.lat, d.lng])
        .addTo(map)
        .bindPopup(`<strong>${d.label}</strong><br/>Vehicles available`);
    });

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapInstance.current || !selectedLocation) return;
    const dest = destinations.find((d) => d.name === selectedLocation);
    if (dest) {
      mapInstance.current.setView([dest.lat, dest.lng], 12, { animate: true });
    }
  }, [selectedLocation]);

  return <div ref={mapRef} className={`h-64 w-full rounded-xl ${className}`} />;
};

export default DestinationMap;
