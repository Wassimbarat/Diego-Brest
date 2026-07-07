import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Tooltip, ZoomControl, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import { CITIES, MAP_HUB, MAP_CENTER, MAP_ZOOM } from './data/cities.js'

const LAYERS = {
  sat: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution:
      'Imagery &copy; <a href="https://www.esri.com/">Esri</a> - Source: Esri, Maxar, Earthstar Geographics, GIS User Community',
    label: 'Plan',
  },
  osm: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
    label: 'Satellite',
  },
}

function makeMarkerIcon(isActive) {
  return L.divIcon({
    className: 'db-mk-wrap',
    html: `<span class="db-mk${isActive ? ' is-active' : ''}"><span class="db-mk__halo"></span><span class="db-mk__dot"></span></span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    tooltipAnchor: [0, -15],
  })
}

function WheelZoomOnFocus() {
  const map = useMap()
  useEffect(() => {
    map.scrollWheelZoom.disable()
    const enable = () => map.scrollWheelZoom.enable()
    const disable = () => map.scrollWheelZoom.disable()
    map.on('focus', enable)
    map.on('blur', disable)
    map.on('mouseout', disable)
    return () => {
      map.off('focus', enable)
      map.off('blur', disable)
      map.off('mouseout', disable)
    }
  }, [map])
  return null
}

export default function MadagascarMapSection() {
  const [selectedId, setSelectedId] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia?.('(max-width: 640px)').matches
      ? null
      : MAP_HUB
  )
  const [layer, setLayer] = useState('sat')
  const mapRef = useRef(null)

  const selected = CITIES.find((c) => c.id === selectedId) || null

  const recenter = () => {
    const map = mapRef.current
    if (!map) return
    const bounds = L.latLngBounds(CITIES.map((c) => c.coords))
    map.flyToBounds(bounds, { padding: [70, 70], duration: 1.1 })
  }

  const selectCity = (city) => {
    setSelectedId(city.id)
    const map = mapRef.current
    if (map) map.panTo(city.coords, { animate: true, duration: 0.6 })
  }

  return (
    <section id="carte" className="map-fullscreen-section">
      <div className="map-sticky">
      <div className="map-fullscreen">
        <MapContainer
          center={MAP_CENTER}
          zoom={MAP_ZOOM}
          minZoom={5}
          maxZoom={17}
          scrollWheelZoom={false}
          zoomControl={false}
          ref={mapRef}
        >
          <TileLayer
            key={layer}
            url={LAYERS[layer].url}
            attribution={LAYERS[layer].attribution}
            maxZoom={19}
          />
          <ZoomControl position="bottomleft" />
          <WheelZoomOnFocus />

          {CITIES.map((c) => (
            <Marker
              key={c.id}
              position={c.coords}
              icon={makeMarkerIcon(c.id === selectedId)}
              eventHandlers={{ click: () => selectCity(c) }}
              keyboard
              title={c.name}
            >
              <Tooltip direction="top" offset={[0, -6]} opacity={1} className="db-mk-tip">
                {c.name}
              </Tooltip>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="map-dark-overlay" aria-hidden="true" />

      <div className="map-title-overlay">
        <span className="db-eyebrow">Nos actions sur le terrain</span>
        <h2>Nos actions dans le nord de Madagascar</h2>
        <p>Explorez les communes, CSB et projets accompagnés par Diego Brest.</p>
      </div>

      <div className="map-controls-overlay">
        <button
          type="button"
          className="db-map__ctrl"
          onClick={() => setLayer((l) => (l === 'sat' ? 'osm' : 'sat'))}
          aria-label={`Basculer vers la vue ${LAYERS[layer].label}`}
          title={`Vue ${LAYERS[layer].label}`}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{LAYERS[layer].label}</span>
        </button>
        <button
          type="button"
          className="db-map__ctrl"
          onClick={recenter}
          aria-label="Recentrer la carte sur le nord de Madagascar"
          title="Recentrer"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>Recentrer</span>
        </button>
      </div>

      {selected && (
        <aside className="map-city-card" key={selected.id} aria-live="polite">
          <button
            type="button"
            className="map-city-card__close"
            onClick={() => setSelectedId(null)}
            aria-label="Fermer la fiche"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          {selected.image && (
            <div className="map-city-card__media">
              <img
                src={selected.image}
                alt={`Vue de ${selected.name}`}
                className="map-city-card__img"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.parentElement.style.display = 'none'
                }}
              />
            </div>
          )}

          <h3 className="map-city-card__name">{selected.name}</h3>
          <p className="db-fiche__region">
            Région {selected.region} · {selected.district}
          </p>
          <p className="db-fiche__summary">{selected.summary}</p>

          <div className="db-fiche__grid">
            <div className="db-fiche__cell">
              <span>Population</span>
              <b>{selected.population}</b>
            </div>
            <div className="db-fiche__cell">
              <span>Surface</span>
              <b>{selected.surface}</b>
            </div>
            <div className="db-fiche__cell">
              <span>Source d'énergie</span>
              <b>{selected.energy}</b>
            </div>
            <div className="db-fiche__cell">
              <span>District</span>
              <b>{selected.district}</b>
            </div>
            <div className="db-fiche__cell db-fiche__cell--wide">
              <span>Centre de santé associé</span>
              <b>{selected.csb}</b>
            </div>
          </div>

          <div className="db-fiche__actions">
            <span>Actions Diego Brest</span>
            <div className="db-fiche__tags">
              {selected.actions.map((a) => (
                <span className="db-tag" key={a}>
                  {a}
                </span>
              ))}
            </div>
          </div>
        </aside>
      )}

      <div className="map-legend-overlay">
        <span><i style={{ background: '#f9a825' }} />Ville pivot / sélectionnée</span>
        <span><i style={{ background: '#38bdf8' }} />Communes accompagnées</span>
        <span><i className="is-csb" />Centre de santé (CSB)</span>
      </div>
      </div>
    </section>
  )
}
