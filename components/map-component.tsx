"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Popup, Marker, Polyline, Tooltip } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Icono más simple para los marcadores
const simpleIcon = L.divIcon({
  className: "custom-div-icon",
  html: `<div style="background-color: #3b82f6; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white;"></div>`,
  iconSize: [12, 12],
  iconAnchor: [6, 6],
  popupAnchor: [0, -6],
})

// Icono para el centro de operaciones
const centerIcon = L.icon({
  iconUrl: "/location-pin-on-city-map.png",
  iconSize: [25, 25],
  iconAnchor: [12, 25],
  popupAnchor: [0, -25],
})

// Coordenadas aproximadas para diferentes zonas de Córdoba, Colombia
const zonasCoordenadas = {
  Norte: { lat: 8.7489, lng: -75.8858 }, // Montería (capital)
  Sur: { lat: 8.65, lng: -75.9 }, // Al sur de Montería
  Oriente: { lat: 8.7, lng: -75.75 }, // Al este de Montería
  Occidente: { lat: 8.75, lng: -76.0 }, // Al oeste de Montería
  Centro: { lat: 8.72, lng: -75.9 }, // Centro de Montería
}

// Nombres ficticios para pacientes
const nombresPacientes = [
  "Ana María Rodríguez",
  "Carlos Gómez",
  "Luisa Fernanda Martínez",
  "Juan Pablo Sánchez",
  "María José López",
  "Pedro Antonio Ramírez",
  "Sofía Alejandra Pérez",
  "Diego Alejandro Torres",
  "Valentina Herrera",
  "Andrés Felipe Díaz",
  "Camila Andrea Vargas",
  "Santiago Jiménez",
  "Isabella Morales",
  "Mateo Álvarez",
  "Gabriela Castro",
  "Daniel Ortiz",
  "Valeria Ruiz",
  "Samuel Hernández",
  "Mariana Mendoza",
  "Nicolás Gutiérrez",
]

// Función para generar direcciones ficticias con nombres de pacientes
function generarDireccionesFicticias(centro: { lat: number; lng: number }, radio: number, numPuntos = 7) {
  const direcciones = []

  // Generar puntos aleatorios alrededor del centro
  for (let i = 0; i < numPuntos; i++) {
    // Usar ángulos aleatorios y distancias aleatorias dentro del radio
    const angulo = Math.random() * 2 * Math.PI
    const distancia = (0.3 + Math.random() * 0.7) * radio // Entre 30% y 100% del radio máximo

    const lat = centro.lat + distancia * Math.cos(angulo)
    const lng = centro.lng + distancia * Math.sin(angulo)

    // Generar dirección ficticia
    const direccion = `Calle ${Math.floor(Math.random() * 100) + 1} #${Math.floor(Math.random() * 100) + 1}-${Math.floor(Math.random() * 100) + 1}`

    // Seleccionar un nombre aleatorio de paciente
    const nombrePaciente = nombresPacientes[Math.floor(Math.random() * nombresPacientes.length)]

    direcciones.push({
      lat,
      lng,
      direccion,
      paciente: nombrePaciente,
    })
  }

  return direcciones
}

interface MapComponentProps {
  equipos: any[]
  equipoColors: Record<string, string>
}

export default function MapComponent({ equipos, equipoColors }: MapComponentProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  // Centro del mapa (Montería, Córdoba, Colombia)
  const center = { lat: 8.7489, lng: -75.8858 }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow">
        <MapContainer
          center={[center.lat, center.lng]}
          zoom={12}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {equipos.map((equipo) => {
            // Determinar la zona para este equipo
            const zona = equipo.zonaGeografica || "Centro"
            const coordenadas = zonasCoordenadas[zona] || center

            // Generar direcciones ficticias para este equipo
            const radio = 0.02 + Math.random() * 0.03 // Radio aleatorio entre 0.02 y 0.05 (aproximadamente 2-5 km)
            const direccionesFicticias = generarDireccionesFicticias(coordenadas, radio)

            // Color para este equipo
            const color = equipoColors[equipo.id] || "#999"

            // Crear un icono personalizado con el color del equipo
            const equipoIcon = L.divIcon({
              className: "custom-div-icon",
              html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white;"></div>`,
              iconSize: [12, 12],
              iconAnchor: [6, 6],
              popupAnchor: [0, -6],
            })

            return (
              <div key={equipo.id}>
                {/* Marcador para el centro de operaciones */}
                <Marker position={[coordenadas.lat, coordenadas.lng]} icon={centerIcon}>
                  <Popup>
                    <div>
                      <h3 className="font-bold">{equipo.nombre}</h3>
                      <p>Centro de operaciones</p>
                      <p>Zona: {zona}</p>
                      <p>Capacidad: {equipo.capacidadDiaria} visitas/día</p>
                    </div>
                  </Popup>
                </Marker>

                {/* Marcadores para cada dirección en la ruta */}
                {direccionesFicticias.map((dir, index) => (
                  <Marker key={`${equipo.id}-dir-${index}`} position={[dir.lat, dir.lng]} icon={equipoIcon}>
                    <Tooltip permanent direction="top" offset={[0, -10]}>
                      <span className="font-semibold">{index + 1}</span>
                    </Tooltip>
                    <Popup>
                      <div>
                        <h3 className="font-bold">Visita #{index + 1}</h3>
                        <p>
                          <span className="font-semibold">Paciente:</span> {dir.paciente}
                        </p>
                        <p>
                          <span className="font-semibold">Dirección:</span> {dir.direccion}
                        </p>
                        <p>
                          <span className="font-semibold">Equipo:</span> {equipo.nombre}
                        </p>
                      </div>
                    </Popup>
                  </Marker>
                ))}

                {/* Línea continua que conecta las direcciones (ruta) */}
                <Polyline
                  positions={direccionesFicticias.map((dir) => [dir.lat, dir.lng])}
                  pathOptions={{
                    color: color,
                    weight: 3,
                  }}
                >
                  <Popup>
                    <div>
                      <h3 className="font-bold">Ruta de {equipo.nombre}</h3>
                      <p>Total visitas: {direccionesFicticias.length}</p>
                      <p>Región: {zona}</p>
                    </div>
                  </Popup>
                </Polyline>
              </div>
            )
          })}
        </MapContainer>
      </div>

      {/* Leyenda debajo del mapa */}
      <div className="mt-3 p-3 bg-white rounded-md shadow-sm border border-gray-200">
        <div className="flex flex-wrap gap-4">
          {equipos.map((equipo) => {
            const color = equipoColors[equipo.id] || "#999"
            return (
              <div key={equipo.id} className="flex items-center">
                <div
                  className="w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: color, border: "1px solid rgba(0,0,0,0.2)" }}
                ></div>
                <span className="text-xs">{equipo.nombre}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
