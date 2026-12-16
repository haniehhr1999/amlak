"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import Link from "next/link";
import { useEffect } from "react";
import type { Property } from "@prisma/client";
import "leaflet/dist/leaflet.css";

const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function FlyTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 14, { duration: 0.8 });
  }, [lat, lng, map]);
  return null;
}

export default function MapInner({
  properties,
  activeId,
  onSelect,
}: {
  properties: Property[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const active = properties.find((p) => p.id === activeId) ?? properties[0];
  const center: [number, number] = active?.lat && active?.lng ? [active.lat, active.lng] : [35.78, 51.42];

  return (
    <div className="h-[480px] overflow-hidden rounded-2xl border border-border">
      <MapContainer center={center} zoom={12} className="h-full w-full" scrollWheelZoom>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {active?.lat && active?.lng && <FlyTo lat={active.lat} lng={active.lng} />}
        {properties.map((p) =>
          p.lat && p.lng ? (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={icon}
              eventHandlers={{ click: () => onSelect(p.id) }}
            >
              <Popup>
                <p className="mb-1 font-semibold">{p.title}</p>
                <Link href={`/properties/${p.slug}`} className="text-primary text-sm">
                  مشاهده جزئیات
                </Link>
              </Popup>
            </Marker>
          ) : null
        )}
      </MapContainer>
    </div>
  );
}