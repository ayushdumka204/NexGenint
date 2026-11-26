import { useState } from "react"
import { indiaPaths } from "./indiaMapPaths"

interface CityNode {
  name: string
  type: "office" | "city"
  x: number
  y: number
  labelOffset: { dx: number; dy: number; anchor?: "start" | "middle" | "end" }
  address?: string
  role: string
}

const keyLocations: CityNode[] = [
  {
    name: "Delhi",
    type: "office",
    x: 212,
    y: 222,
    labelOffset: { dx: -14, dy: 6, anchor: "end" },
    address: "A,26 Block B, Mohan Cooperative Industrial Estate, New Delhi-110044",
    role: "Corporate HQ · Central Research & CATI Operations",
  },
  {
    name: "Haldwani",
    type: "office",
    x: 256,
    y: 198,
    labelOffset: { dx: 14, dy: -4, anchor: "start" },
    address: "Gorapadav, Bareilly Road, Haldwani, Uttarakhand",
    role: "Northern Regional Office · Hill State & Rural Field Hub",
  },
  {
    name: "Lucknow",
    type: "office",
    x: 292,
    y: 258,
    labelOffset: { dx: 14, dy: 6, anchor: "start" },
    address: "59/29 Rampur Alambagh, Lucknow-226005",
    role: "Central Regional Office · Gangetic Plains Operations",
  },
  {
    name: "Chandigarh",
    type: "city",
    x: 195,
    y: 175,
    labelOffset: { dx: -12, dy: -6, anchor: "end" },
    role: "North Hub · Punjab & Haryana Field Station",
  },
  {
    name: "Ahmedabad",
    type: "city",
    x: 132,
    y: 350,
    labelOffset: { dx: -12, dy: 4, anchor: "end" },
    role: "West Hub · Gujarat & Industrial Corridor Field Team",
  },
  {
    name: "Mumbai",
    type: "city",
    x: 148,
    y: 448,
    labelOffset: { dx: -12, dy: 4, anchor: "end" },
    role: "Financial Capital Hub · Western Metro Field Base",
  },
  {
    name: "Pune",
    type: "city",
    x: 175,
    y: 474,
    labelOffset: { dx: 14, dy: 6, anchor: "start" },
    role: "Auto & Manufacturing Hub · Maharashtra Central Team",
  },
  {
    name: "Bengaluru",
    type: "city",
    x: 224,
    y: 574,
    labelOffset: { dx: -14, dy: 5, anchor: "end" },
    role: "South Hub · Karnataka & Tech Ecosystem Field Team",
  },
  {
    name: "Chennai",
    type: "city",
    x: 276,
    y: 568,
    labelOffset: { dx: 14, dy: 6, anchor: "start" },
    role: "South-East Hub · Tamil Nadu & Industrial Corridor",
  },
  {
    name: "Kolkata",
    type: "city",
    x: 398,
    y: 358,
    labelOffset: { dx: 14, dy: 8, anchor: "start" },
    role: "East Hub · West Bengal, Bihar & Odisha Gateway",
  },
  {
    name: "Guwahati",
    type: "city",
    x: 476,
    y: 274,
    labelOffset: { dx: 0, dy: -12, anchor: "middle" },
    role: "Northeast Hub · Seven Sisters Regional Field Gateway",
  },
]

// 36 Distributed Tier II, III & Rural Nodes
const ruralNodes = [
  { x: 190, y: 138 }, { x: 222, y: 142 }, { x: 245, y: 165 }, { x: 182, y: 202 },
  { x: 235, y: 242 }, { x: 184, y: 260 }, { x: 215, y: 280 }, { x: 254, y: 270 },
  { x: 334, y: 270 }, { x: 362, y: 288 }, { x: 325, y: 312 }, { x: 365, y: 335 },
  { x: 435, y: 320 }, { x: 456, y: 298 }, { x: 504, y: 252 }, { x: 520, y: 282 },
  { x: 494, y: 315 }, { x: 120, y: 370 }, { x: 165, y: 385 }, { x: 205, y: 360 },
  { x: 250, y: 342 }, { x: 295, y: 362 }, { x: 345, y: 390 }, { x: 385, y: 405 },
  { x: 198, y: 415 }, { x: 242, y: 422 }, { x: 284, y: 435 }, { x: 332, y: 455 },
  { x: 168, y: 502 }, { x: 218, y: 490 }, { x: 262, y: 505 }, { x: 308, y: 522 },
  { x: 205, y: 545 }, { x: 262, y: 574 }, { x: 225, y: 612 }, { x: 252, y: 630 }
]

// Closed Loop Network Route for Moving Particle
const flightPathD =
  "M 212 222 L 256 198 L 292 258 L 398 358 L 476 274 L 398 358 L 276 568 L 224 574 L 175 474 L 148 448 L 132 350 L 195 175 Z"

export default function IndiaNetworkMap({
  activeOffice,
  onSelectLocation,
}: {
  activeOffice?: string
  onSelectLocation?: (name: string) => void
}) {
  const [hovered, setHovered] = useState<CityNode | null>(null)

  const selectedNode =
    hovered || keyLocations.find((k) => k.name.toLowerCase().includes((activeOffice || "").toLowerCase()))

  return (
    <div className="net-map-card">
      {/* Interactive Tooltip Bar */}
      <div
        style={{
          minHeight: "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "6px 14px",
          background: selectedNode?.type === "office" ? "#170a36" : "#f8fafc",
          color: selectedNode?.type === "office" ? "#ffffff" : "#1e293b",
          border: "none",
          borderRadius: "10px",
          marginBottom: "12px",
          transition: "all 0.2s ease",
          fontSize: "12px",
        }}
      >
        {selectedNode ? (
          <div>
            <strong style={{ color: selectedNode.type === "office" ? "#80cb29" : "#170a36", marginRight: "8px" }}>
              {selectedNode.name} {selectedNode.type === "office" ? "★ Operating Office" : "• Field Station"}
            </strong>
            <span style={{ opacity: 0.85 }}>{selectedNode.role}</span>
          </div>
        ) : (
          <div style={{ color: "#64748b", display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#80cb29" }} />
            <span>Hover or tap any node to inspect operating hub &amp; coverage capabilities</span>
          </div>
        )}
      </div>

      {/* SVG Map Container */}
      <div className="net-map-visual-wrap">
        <svg
          viewBox="0 0 612 696"
          className="net-map-svg"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Interactive Pan-India Network Map"
        >
          <defs>
            {/* Technical Grid Pattern matching slide */}
            <pattern id="net-grid" width="36" height="36" patternUnits="userSpaceOnUse">
              <path
                d="M 36 0 L 0 0 0 36"
                fill="none"
                stroke="rgba(148, 163, 184, 0.22)"
                strokeWidth="0.85"
                strokeDasharray="2 3"
              />
            </pattern>

            {/* Glowing Drop Filter */}
            <filter id="glow-green" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* 1. Off-white Canvas & Grid Background (stroke="none" removes card border) */}
          <rect width="612" height="696" fill="#f8fafc" stroke="none" />
          <rect width="612" height="696" fill="url(#net-grid)" stroke="none" />

          {/* 2. Inlined Vector India Landmass with drop shadow for enhanced outer boundary visibility */}
          <g id="india-landmass" filter="drop-shadow(0 4px 14px rgba(15, 23, 42, 0.15))">
            {indiaPaths.map((statePath) => (
              <path
                key={statePath.id}
                id={statePath.id}
                d={statePath.d}
                fill="#f1f5f9"
                stroke="#94a3b8"
                strokeWidth={1.3}
                strokeLinejoin="round"
                className="net-state-path"
              />
            ))}
          </g>

          {/* 3. Dashed Secondary Mesh Connections */}
          <g opacity="0.45" stroke="#0284c7" strokeWidth="1.2" strokeDasharray="3 3">
            <line x1="212" y1="222" x2="132" y2="350" />
            <line x1="212" y1="222" x2="292" y2="258" />
            <line x1="292" y1="258" x2="224" y2="574" />
            <line x1="148" y1="448" x2="276" y2="568" />
            <line x1="398" y1="358" x2="212" y2="222" />
            <line x1="256" y1="198" x2="292" y2="258" />
          </g>

          {/* 4. Primary Network Flight Path */}
          <path
            id="net-flight-path"
            d={flightPathD}
            fill="none"
            stroke="#170a36"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            opacity="0.6"
          />

          {/* 5. ANIMATED TRAVELING POINT (Point 1 place se dusre place me move karega) */}
          {/* Animated Halo */}
          <circle r="12" fill="none" stroke="#80cb29" strokeWidth="2.2" opacity="0.75">
            <animateMotion dur="13s" repeatCount="indefinite" path={flightPathD} />
          </circle>

          {/* Animated Core Glow */}
          <circle r="6.5" fill="#80cb29" filter="url(#glow-green)">
            <animateMotion dur="13s" repeatCount="indefinite" path={flightPathD} />
          </circle>

          {/* Animated White Spark Center */}
          <circle r="3.2" fill="#ffffff">
            <animateMotion dur="13s" repeatCount="indefinite" path={flightPathD} />
          </circle>

          {/* 6. Tier II, III & Rural Micro Dots */}
          <g>
            {ruralNodes.map((dot, idx) => (
              <circle
                key={`rural-${idx}`}
                cx={dot.x}
                cy={dot.y}
                r="3.2"
                fill="#94a3b8"
                stroke="#ffffff"
                strokeWidth="0.8"
                opacity="0.85"
              />
            ))}
          </g>

          {/* 7. City Teams (Green Nodes) */}
          {keyLocations
            .filter((node) => node.type === "city")
            .map((city) => {
              const isSelected = selectedNode?.name === city.name
              return (
                <g
                  key={city.name}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHovered(city)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => onSelectLocation && onSelectLocation(city.name)}
                >
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={isSelected ? "9" : "6.5"}
                    fill="#80cb29"
                    stroke="#ffffff"
                    strokeWidth="2.2"
                    filter="drop-shadow(0 2px 4px rgba(0,0,0,0.18))"
                  />
                  <text
                    x={city.x + city.labelOffset.dx}
                    y={city.y + city.labelOffset.dy}
                    textAnchor={city.labelOffset.anchor || "start"}
                    fontSize={isSelected ? "12.5" : "11"}
                    fontWeight="800"
                    fill="#170a36"
                    paintOrder="stroke fill"
                    stroke="#ffffff"
                    strokeWidth="4"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    fontFamily="inherit"
                    style={{ pointerEvents: "none" }}
                  >
                    {city.name}
                  </text>
                </g>
              )
            })}

          {/* 8. Offices (Hubs with Radar Pulses) */}
          {keyLocations
            .filter((node) => node.type === "office")
            .map((office) => {
              const isSelected = selectedNode?.name === office.name
              return (
                <g
                  key={office.name}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHovered(office)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => onSelectLocation && onSelectLocation(office.name)}
                >
                  {/* Radar Expanding Rings */}
                  <circle
                    cx={office.x}
                    cy={office.y}
                    r="8"
                    fill="none"
                    stroke="#170a36"
                    strokeWidth="1.5"
                    className="net-office-radar"
                  />

                  {/* Outer Glow Halo */}
                  <circle
                    cx={office.x}
                    cy={office.y}
                    r={isSelected ? "14" : "11.5"}
                    fill="rgba(23, 10, 54, 0.18)"
                  />

                  {/* Office Dark Blue Body */}
                  <circle
                    cx={office.x}
                    cy={office.y}
                    r={isSelected ? "8.5" : "7.5"}
                    fill="#170a36"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />

                  {/* Office Center Dot */}
                  <circle cx={office.x} cy={office.y} r="2.8" fill="#80cb29" />

                  {/* Text Label with White Halo */}
                  <text
                    x={office.x + office.labelOffset.dx}
                    y={office.y + office.labelOffset.dy}
                    textAnchor={office.labelOffset.anchor || "start"}
                    fontSize={isSelected ? "13.5" : "12"}
                    fontWeight="800"
                    fill="#170a36"
                    paintOrder="stroke fill"
                    stroke="#ffffff"
                    strokeWidth="4.2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    fontFamily="inherit"
                    style={{ pointerEvents: "none" }}
                  >
                    {office.name}
                  </text>
                </g>
              )
            })}
        </svg>
      </div>

      {/* Map Legend matching the image */}
      <div className="net-map-legend">
        <div className="net-legend-item">
          <span className="net-legend-dot net-legend-dot--office" />
          <span>Office (Delhi · Haldwani · Lucknow)</span>
        </div>
        <div className="net-legend-item">
          <span className="net-legend-dot net-legend-dot--city" />
          <span>City team</span>
        </div>
        <div className="net-legend-item">
          <span className="net-legend-dot net-legend-dot--rural" />
          <span>Tier II, III and rural reach</span>
        </div>
      </div>
    </div>
  )
}
