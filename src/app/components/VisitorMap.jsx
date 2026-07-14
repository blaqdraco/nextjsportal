'use client'
import { useMemo, useState } from 'react'
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from 'react-simple-maps'
import { scaleLinear } from 'd3-scale'

// City-level coordinates [lng, lat] — tried before country centroid
const CITY_COORDS = {
  // Tanzania
  'Dar es Salaam': [39.2695, -6.8235], 'Dodoma': [35.7396, -6.1722],
  'Mwanza': [32.9000, -2.5167], 'Arusha': [36.6822, -3.3869],
  'Mbeya': [33.4500, -8.9000], 'Morogoro': [37.6667, -6.8333],
  'Tanga': [39.0983, -5.0693], 'Zanzibar': [39.1942, -6.1659],
  'Tabora': [32.8000, -5.0167], 'Kigoma': [29.6267, -4.8764],
  // Kenya
  'Nairobi': [36.8219, -1.2921], 'Mombasa': [39.6682, -4.0435],
  'Kisumu': [34.7617, -0.1022], 'Nakuru': [36.0667, -0.2833],
  'Eldoret': [35.2698, 0.5200],
  // Uganda
  'Kampala': [32.5822, 0.3476], 'Gulu': [32.2992, 2.7756],
  'Jinja': [33.2041, 0.4244],
  // Nigeria
  'Lagos': [3.3792, 6.5244], 'Abuja': [7.5248, 9.0579],
  'Kano': [8.5241, 12.0022], 'Ibadan': [3.9470, 7.3775],
  'Port Harcourt': [7.0134, 4.8156],
  // South Africa
  'Johannesburg': [28.0473, -26.2041], 'Cape Town': [18.4241, -33.9249],
  'Durban': [31.0218, -29.8587], 'Pretoria': [28.1881, -25.7479],
  // Ghana
  'Accra': [-0.1870, 5.6037], 'Kumasi': [-1.6247, 6.6885],
  // Ethiopia
  'Addis Ababa': [38.7469, 9.0300], 'Dire Dawa': [41.8661, 9.5931],
  // Egypt
  'Cairo': [31.2357, 30.0444], 'Alexandria': [29.9187, 31.2001],
  'Giza': [31.2107, 30.0131], 'Luxor': [32.6396, 25.6872],
  // Morocco
  'Casablanca': [-7.5898, 33.5731], 'Rabat': [-6.8498, 34.0209],
  'Marrakech': [-7.9811, 31.6295], 'Fes': [-5.0136, 34.0333],
  // United States
  'New York': [-74.0060, 40.7128], 'Los Angeles': [-118.2437, 34.0522],
  'Chicago': [-87.6298, 41.8781], 'Houston': [-95.3698, 29.7604],
  'Phoenix': [-112.0740, 33.4484], 'Philadelphia': [-75.1652, 39.9526],
  'San Antonio': [-98.4936, 29.4241], 'San Diego': [-117.1611, 32.7157],
  'Dallas': [-96.7970, 32.7767], 'San Jose': [-121.8863, 37.3382],
  'Austin': [-97.7431, 30.2672], 'Seattle': [-122.3321, 47.6062],
  'Denver': [-104.9903, 39.7392], 'Boston': [-71.0589, 42.3601],
  'Atlanta': [-84.3880, 33.7490], 'Miami': [-80.1918, 25.7617],
  'Minneapolis': [-93.2650, 44.9778], 'Portland': [-122.6765, 45.5051],
  'Las Vegas': [-115.1398, 36.1699], 'Detroit': [-83.0458, 42.3314],
  // United Kingdom
  'London': [-0.1276, 51.5074], 'Manchester': [-2.2426, 53.4808],
  'Birmingham': [-1.8904, 52.4862], 'Glasgow': [-4.2518, 55.8642],
  'Liverpool': [-2.9916, 53.4084], 'Leeds': [-1.5491, 53.8008],
  // Germany
  'Berlin': [13.4050, 52.5200], 'Hamburg': [9.9937, 53.5753],
  'Munich': [11.5820, 48.1351], 'Cologne': [6.9603, 50.9333],
  'Frankfurt': [8.6821, 50.1109], 'Stuttgart': [9.1829, 48.7758],
  // France
  'Paris': [2.3522, 48.8566], 'Lyon': [4.8357, 45.7640],
  'Marseille': [5.3698, 43.2965], 'Toulouse': [1.4442, 43.6047],
  // Netherlands
  'Amsterdam': [4.9041, 52.3676], 'Rotterdam': [4.4777, 51.9244],
  'The Hague': [4.3007, 52.0705], 'Utrecht': [5.1214, 52.0907],
  // India
  'Mumbai': [72.8777, 19.0760], 'Delhi': [77.1025, 28.7041],
  'Bangalore': [77.5946, 12.9716], 'Hyderabad': [78.4867, 17.3850],
  'Chennai': [80.2707, 13.0827], 'Kolkata': [88.3639, 22.5726],
  'Pune': [73.8567, 18.5204], 'Ahmedabad': [72.5714, 23.0225],
  // China
  'Beijing': [116.4074, 39.9042], 'Shanghai': [121.4737, 31.2304],
  'Shenzhen': [114.0579, 22.5431], 'Guangzhou': [113.2644, 23.1291],
  'Chengdu': [104.0665, 30.5728], 'Wuhan': [114.3054, 30.5928],
  // Brazil
  'São Paulo': [-46.6333, -23.5505], 'Rio de Janeiro': [-43.1729, -22.9068],
  'Brasilia': [-47.9292, -15.7801], 'Salvador': [-38.5016, -12.9714],
  'Fortaleza': [-38.5434, -3.7172], 'Belo Horizonte': [-43.9378, -19.9191],
  // Russia
  'Moscow': [37.6173, 55.7558], 'Saint Petersburg': [30.3351, 59.9311],
  'Novosibirsk': [82.9346, 55.0084], 'Yekaterinburg': [60.6454, 56.8389],
  // Japan
  'Tokyo': [139.6917, 35.6895], 'Osaka': [135.5022, 34.6937],
  'Yokohama': [139.6380, 35.4437], 'Nagoya': [136.9066, 35.1815],
  'Sapporo': [141.3545, 43.0618],
  // Australia
  'Sydney': [151.2093, -33.8688], 'Melbourne': [144.9631, -37.8136],
  'Brisbane': [153.0251, -27.4698], 'Perth': [115.8605, -31.9505],
  'Adelaide': [138.6007, -34.9285],
  // Canada
  'Toronto': [-79.3832, 43.6532], 'Vancouver': [-123.1216, 49.2827],
  'Montreal': [-73.5674, 45.5017], 'Calgary': [-114.0719, 51.0447],
  'Ottawa': [-75.6972, 45.4215],
  // Saudi Arabia
  'Riyadh': [46.7219, 24.6877], 'Jeddah': [39.1925, 21.5433],
  'Mecca': [39.8260, 21.3891], 'Medina': [39.6142, 24.5247],
  // UAE
  'Dubai': [55.2708, 25.2048], 'Abu Dhabi': [54.3773, 24.4539],
  'Sharjah': [55.4033, 25.3462],
  // Pakistan
  'Karachi': [67.0099, 24.8607], 'Lahore': [74.3587, 31.5204],
  'Islamabad': [73.0479, 33.6844], 'Rawalpindi': [73.0479, 33.6007],
  // Turkey
  'Istanbul': [28.9784, 41.0082], 'Ankara': [32.8597, 39.9334],
  'Izmir': [27.1428, 38.4237],
  // Indonesia
  'Jakarta': [106.8456, -6.2088], 'Surabaya': [112.7521, -7.2575],
  'Bandung': [107.6191, -6.9175], 'Medan': [98.6722, 3.5952],
  // Philippines
  'Manila': [120.9842, 14.5995], 'Quezon City': [121.0437, 14.6760],
  'Cebu': [123.8854, 10.3157],
  // Malaysia
  'Kuala Lumpur': [101.6869, 3.1390], 'George Town': [100.3327, 5.4141],
  'Johor Bahru': [103.7578, 1.4927],
  // Singapore
  'Singapore': [103.8198, 1.3521],
  // South Korea
  'Seoul': [126.9780, 37.5665], 'Busan': [129.0403, 35.1796],
  'Incheon': [126.7052, 37.4563],
  // Poland
  'Warsaw': [21.0122, 52.2297], 'Krakow': [19.9450, 50.0647],
  'Lodz': [19.4559, 51.7592], 'Wroclaw': [17.0385, 51.1079],
  // Ukraine
  'Kyiv': [30.5238, 50.4501], 'Kharkiv': [36.2304, 49.9935],
  'Odessa': [30.7233, 46.4825],
  // Spain
  'Madrid': [-3.7038, 40.4168], 'Barcelona': [2.1734, 41.3851],
  'Valencia': [-0.3763, 39.4699], 'Seville': [-5.9844, 37.3891],
  // Italy
  'Rome': [12.4964, 41.9028], 'Milan': [9.1900, 45.4654],
  'Naples': [14.2681, 40.8518], 'Turin': [7.6869, 45.0703],
  // Mexico
  'Mexico City': [-99.1332, 19.4326], 'Guadalajara': [-103.3496, 20.6597],
  'Monterrey': [-100.3161, 25.6866], 'Puebla': [-98.2063, 19.0413],
  // Argentina
  'Buenos Aires': [-58.3816, -34.6037], 'Cordoba': [-64.1811, -31.4201],
  'Rosario': [-60.6505, -32.9468],
  // Colombia
  'Bogota': [-74.0721, 4.7110], 'Medellin': [-75.5812, 6.2442],
  'Cali': [-76.5320, 3.4516],
}

// Country centroid — last-resort fallback only
const COUNTRY_CENTROIDS = {
  'Afghanistan': [67.71, 33.93], 'Albania': [20.17, 41.15], 'Algeria': [1.66, 28.03],
  'Angola': [17.87, -11.20], 'Argentina': [-63.62, -38.42], 'Armenia': [45.04, 40.07],
  'Australia': [133.78, -25.27], 'Austria': [14.55, 47.52], 'Azerbaijan': [47.58, 40.14],
  'Bahrain': [50.56, 26.07], 'Bangladesh': [90.36, 23.68], 'Belarus': [27.95, 53.71],
  'Belgium': [4.47, 50.50], 'Bolivia': [-64.97, -16.29], 'Bosnia and Herzegovina': [17.68, 43.92],
  'Brazil': [-51.93, -14.24], 'Bulgaria': [25.49, 42.73], 'Cameroon': [12.35, 5.70],
  'Canada': [-96.80, 60.00], 'Chile': [-71.54, -35.68], 'China': [104.20, 35.86],
  'Colombia': [-74.30, 4.57], 'Croatia': [15.20, 45.10], 'Cuba': [-79.52, 21.52],
  'Czech Republic': [15.47, 49.82], 'Denmark': [9.50, 56.26], 'Ecuador': [-78.18, -1.83],
  'Egypt': [30.80, 26.82], 'Ethiopia': [40.49, 9.15], 'Finland': [25.75, 61.92],
  'France': [2.21, 46.23], 'Georgia': [43.36, 42.32], 'Germany': [10.45, 51.17],
  'Ghana': [-1.02, 7.95], 'Greece': [21.82, 39.07], 'Guatemala': [-90.23, 15.78],
  'Honduras': [-86.24, 15.20], 'Hungary': [19.50, 47.16], 'India': [78.96, 20.59],
  'Indonesia': [113.92, -0.79], 'Iran': [53.69, 32.43], 'Iraq': [43.68, 33.22],
  'Ireland': [-8.24, 53.41], 'Israel': [34.85, 31.05], 'Italy': [12.57, 41.87],
  'Japan': [138.25, 36.20], 'Jordan': [36.24, 30.59], 'Kazakhstan': [66.92, 48.02],
  'Kenya': [37.91, 0.02], 'Kuwait': [47.48, 29.31], 'Lebanon': [35.86, 33.85],
  'Libya': [17.23, 26.34], 'Lithuania': [23.88, 55.17], 'Malaysia': [109.70, 4.21],
  'Mexico': [-102.55, 23.63], 'Morocco': [-7.09, 31.79], 'Mozambique': [35.53, -18.67],
  'Myanmar': [96.66, 19.15], 'Nepal': [84.12, 28.39], 'Netherlands': [5.29, 52.13],
  'New Zealand': [174.89, -40.90], 'Nigeria': [8.68, 9.08], 'North Korea': [127.51, 40.34],
  'Norway': [8.47, 60.47], 'Pakistan': [69.35, 30.38], 'Palestine': [35.25, 31.95],
  'Panama': [-80.78, 8.54], 'Paraguay': [-58.44, -23.44], 'Peru': [-75.02, -9.19],
  'Philippines': [122.56, 12.88], 'Poland': [19.15, 51.92], 'Portugal': [-8.22, 39.40],
  'Qatar': [51.18, 25.35], 'Romania': [24.97, 45.94], 'Russia': [105.32, 61.52],
  'Saudi Arabia': [45.08, 23.89], 'Senegal': [-14.45, 14.50], 'Serbia': [21.01, 44.02],
  'Singapore': [103.82, 1.36], 'Slovakia': [19.70, 48.67], 'South Africa': [22.94, -30.56],
  'South Korea': [127.77, 35.91], 'Spain': [-3.75, 40.46], 'Sri Lanka': [80.77, 7.87],
  'Sudan': [29.87, 12.86], 'Sweden': [18.64, 60.13], 'Switzerland': [8.23, 46.82],
  'Syria': [38.99, 34.80], 'Taiwan': [120.96, 23.70], 'Tanzania': [34.89, -6.37],
  'Thailand': [101.00, 15.87], 'Tunisia': [9.54, 33.89], 'Turkey': [35.24, 38.96],
  'Uganda': [32.29, 1.37], 'Ukraine': [31.17, 48.38], 'United Arab Emirates': [53.85, 23.42],
  'United Kingdom': [-3.44, 55.38], 'United States': [-95.71, 37.09],
  'Uruguay': [-55.77, -32.52], 'Uzbekistan': [63.95, 41.38], 'Venezuela': [-66.59, 6.42],
  'Vietnam': [108.28, 14.06], 'Yemen': [48.52, 15.55], 'Zimbabwe': [29.15, -19.02],
}

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

function resolveCoords(v) {
  // 1. Precise stored lat/lng (new records)
  if (v.latitude != null && v.longitude != null) {
    return [+v.longitude, +v.latitude]
  }
  // 2. City-level lookup
  if (v.city && CITY_COORDS[v.city]) return CITY_COORDS[v.city]
  // 3. Country centroid — last resort
  if (v.country && COUNTRY_CENTROIDS[v.country]) return COUNTRY_CENTROIDS[v.country]
  return null
}

export default function VisitorMap({ visitors }) {
  const [tooltip, setTooltip] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [center, setCenter] = useState([0, 20])

  // Group by city+country key so different cities in the same country get separate dots.
  // If no city, fall back to country-level grouping (one dot per country, not stacked).
  const markers = useMemo(() => {
    const groups = {}
    visitors.forEach((v) => {
      const coords = resolveCoords(v)
      if (!coords) return

      // Key: prefer city|country for separation; country only when no city
      const cityKey = v.city ? `${v.city}|${v.country || ''}` : `__country__|${v.country || ''}`

      if (!groups[cityKey]) {
        groups[cityKey] = {
          coordinates: coords,
          country: v.country || 'Unknown',
          city: v.city || null,
          ips: new Set(),
          count: 0,
          devices: {},
          // flag: does this dot use a centroid (imprecise)?
          isCentroid: !v.city && !CITY_COORDS[v.city],
        }
      }
      groups[cityKey].count += 1
      if (v.ip) groups[cityKey].ips.add(v.ip)
      const dev = v.device || 'Unknown'
      groups[cityKey].devices[dev] = (groups[cityKey].devices[dev] || 0) + 1
    })
    return Object.values(groups)
  }, [visitors])

  const maxCount = Math.max(...markers.map((m) => m.count), 1)

  // Keep dots small (4–14px) so nearby cities don't overlap
  const radiusScale = scaleLinear().domain([1, maxCount]).range([4, 14]).clamp(true)

  // Stats for sidebar
  const countryStats = useMemo(() => {
    const counts = {}
    visitors.forEach((v) => {
      if (v.country) counts[v.country] = (counts[v.country] || 0) + 1
    })
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
  }, [visitors])

  const totalCountries = useMemo(
    () => new Set(visitors.map((v) => v.country).filter(Boolean)).size,
    [visitors]
  )
  const totalCities = useMemo(
    () => new Set(visitors.map((v) => v.city).filter(Boolean)).size,
    [visitors]
  )

  return (
    <div className="bg-[#112240] border border-cyan-900/50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-white">Visitor World Map</h2>
          <p className="text-slate-400 text-xs mt-0.5">
            {totalCountries} countries · {totalCities} cities · {markers.length} locations
          </p>
        </div>
        <div className="flex gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-full bg-cyan-400 opacity-40" />
            1 visitor
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-5 h-5 rounded-full bg-cyan-400 opacity-70" />
            many visitors
          </span>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row">
        {/* Map */}
        <div className="relative flex-1 bg-[#0a1628] min-h-[380px]">
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{ scale: 140, center: [0, 20] }}
            style={{ width: '100%', height: '420px' }}
          >
            <ZoomableGroup
              zoom={zoom}
              center={center}
              onMoveEnd={({ zoom: z, coordinates: c }) => {
                setZoom(z)
                setCenter(c)
              }}
            >
              <Geographies geography={GEO_URL}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="#1e3a5f"
                      stroke="#0d2137"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: 'none' },
                        hover: { fill: '#1e4976', outline: 'none' },
                        pressed: { outline: 'none' },
                      }}
                    />
                  ))
                }
              </Geographies>

              {markers.map((marker, i) => {
                const r = radiusScale(marker.count)
                // Imprecise (country centroid) dots are dimmer and slightly smaller
                const fill = marker.isCentroid ? '#6ee7f7' : '#22d3ee'
                const opacity = marker.isCentroid ? 0.35 : (marker.count === 1 ? 0.55 : 0.82)
                return (
                  <Marker
                    key={i}
                    coordinates={marker.coordinates}
                    onMouseEnter={() =>
                      setTooltip({
                        country: marker.country,
                        city: marker.city,
                        count: marker.count,
                        uniqueIps: marker.ips.size,
                        devices: marker.devices,
                        isCentroid: marker.isCentroid,
                      })
                    }
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {/* Outer glow ring — only for multi-visit city dots */}
                    {marker.count >= 2 && !marker.isCentroid && (
                      <circle
                        r={r + 3}
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth={0.8}
                        opacity={0.2}
                      />
                    )}
                    <circle
                      r={r}
                      fill={fill}
                      fillOpacity={opacity}
                      stroke="#0891b2"
                      strokeWidth={0.6}
                      style={{ cursor: 'pointer' }}
                    />
                    {/* Show count number inside dot only when it fits (r >= 9) */}
                    {marker.count > 1 && r >= 9 && (
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={r * 0.8}
                        fill="white"
                        fontWeight="bold"
                        style={{ pointerEvents: 'none', userSelect: 'none' }}
                      >
                        {marker.count}
                      </text>
                    )}
                  </Marker>
                )
              })}
            </ZoomableGroup>
          </ComposableMap>

          {/* Zoom controls */}
          <div className="absolute bottom-4 left-4 flex flex-col gap-1">
            <button
              onClick={() => setZoom((z) => Math.min(z * 1.5, 8))}
              className="w-7 h-7 flex items-center justify-center bg-[#112240] border border-slate-700 rounded text-white hover:border-cyan-500 text-lg leading-none"
            >
              +
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(z / 1.5, 1))}
              className="w-7 h-7 flex items-center justify-center bg-[#112240] border border-slate-700 rounded text-white hover:border-cyan-500 text-lg leading-none"
            >
              −
            </button>
          </div>

          {/* Tooltip */}
          {tooltip && (
            <div className="absolute top-4 left-4 bg-[#0a192f] border border-cyan-800 rounded-xl px-4 py-3 text-sm shadow-xl pointer-events-none z-10 min-w-[160px]">
              <p className="font-bold text-white mb-1">
                {tooltip.city ? `${tooltip.city}, ` : ''}{tooltip.country}
              </p>
              {tooltip.isCentroid && (
                <p className="text-amber-400 text-xs mb-1">~ country estimate</p>
              )}
              <p className="text-cyan-400">{tooltip.count} visit{tooltip.count !== 1 ? 's' : ''}</p>
              <p className="text-slate-400 text-xs">{tooltip.uniqueIps} unique IP{tooltip.uniqueIps !== 1 ? 's' : ''}</p>
              {Object.keys(tooltip.devices).length > 0 && (
                <div className="mt-1.5 border-t border-slate-700 pt-1.5 text-xs text-slate-400">
                  {Object.entries(tooltip.devices).map(([d, c]) => (
                    <span key={d} className="mr-2">{d}: {c}</span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar stats */}
        <div className="xl:w-56 border-t xl:border-t-0 xl:border-l border-slate-800 p-4 flex flex-col gap-3">
          <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Top Countries</p>
          {countryStats.map(([country, count]) => {
            const pct = Math.round((count / visitors.length) * 100)
            return (
              <div key={country}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white truncate max-w-[120px]">{country}</span>
                  <span className="text-cyan-400 font-mono text-xs ml-2">{count}</span>
                </div>
                <div className="h-1.5 bg-[#0a1628] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
          {visitors.length === 0 && (
            <p className="text-slate-500 text-xs">No visitor data yet</p>
          )}
        </div>
      </div>
    </div>
  )
}
