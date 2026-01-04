"use client"

import { useEffect } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Fix for default marker icons
const iconRetinaUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png"
const iconUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png"
const shadowUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png"

const DefaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
})

L.Marker.prototype.options.icon = DefaultIcon

function MapController({ center }: { center: [number, number] }) {
  const map = useMap()
  useEffect(() => {
    map.flyTo(center, 13)
  }, [center, map])
  return null
}

export default function MapView({ properties }: { properties: any[] }) {
  const center: [number, number] = [46.0207, 7.7491] // Default Zermatt

  return (
    <div className="h-full w-full rounded-xl overflow-hidden shadow-inner border">
      <MapContainer center={center} zoom={13} style={{ height: "100%", width: "100%" }} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {properties.map((prop) => (
             <Marker key={prop.id} position={prop.coordinates || [46.0207, 7.7491]}> {/* Fallback coords */}
                <Popup>
                    <div className="text-sm font-semibold">{prop.title}</div>
                    <div className="text-xs text-muted-foreground">${prop.price} / night</div>
                </Popup>
             </Marker>
        ))}
        {/* <MapController center={center} /> */}
      </MapContainer>
    </div>
  )
}
