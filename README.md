# TECHFEST — THE UNIVERSITY OF TOMORROW

Interactive 3D architectural visualization and spatial storytelling platform built for **Techfest IIT Bombay**. Explore a 460m × 460m master-planned futuristic innovation city combining procedural architectural clusters, landscaped wetlands, autonomous campus shuttles, 200+ instanced figures, and authentic NASA space exploration models.

---

## Key Features

- **8 Master Campus Clusters (460m × 460m Master Plan)**
  - **Central Innovation Core (`DIST-A`)**: 68m Innovation Tower Apex, Exhibition Pavilion, Digital Experience Centre, and Reflecting Basin Plaza.
  - **Academic & Auditorium (`DIST-B`)**: 1,200-seat Grand Academic Auditorium, tiered lecture complexes, and twin faculty wings.
  - **Advanced Research District (`DIST-C`)**: Specialized AI, Robotics, Aerospace, and Cybersecurity institutes alongside Central University Library (`LIB-01`).
  - **Student Life & Residence (`DIST-D`)**: Student dining commons, activity center, and residential towers.
  - **Knowledge & Incubation (`DIST-E`)**: Central University Library (`LIB-01`) and academic commons.
  - **Recreation & Campus Lake (`DIST-F`)**: Lakeside promenade, reflecting water body, and outdoor courts.
  - **Outer Expanded Master Facilities**: Flagship Techfest Convention & Expo Centre (`EXPO`), Advanced AI Research (`SEC-AI`), Startup Innovation Hub (`VENTURE`), Student Residential Village (`VILLAGE`), Sports & Athletics Stadium (`ATHLETICS`), and Botanical Wetlands & Conservatory Dome (`BOTANIC`).
- **Authentic NASA 3D Exhibits**: Public-domain NASA GLB models integrated with Draco/GLTF loading (`70_meter_dish.glb`, `jwst.glb`, `perseverance_rover.glb`).
- **Dual Exploration Modes**:
  - **6-Act Cinematic Scroll Storytelling**: GSAP ScrollTrigger narrative progression from aerial arrival through key districts into free-roam exploration.
  - **Interactive Explore Mode**: Floating `DistrictSelectorDock`, `DistrictInfoDrawer`, calibrated 2D `CampusMinimap` radar, and 9-stop `GuidedTourPill` with auto-advance and keyboard shortcuts.
- **Adaptive Graphics Engine**: Live `GraphicsQualityPill` telemetry (`FPS` readout) supporting `Auto (Adaptive)`, `High`, `Balanced`, and `Performance` tiers with dynamic DPR scaling and shadow configuration.

---

## Controls & Shortcuts

| Input | Action |
| :--- | :--- |
| **Left Click + Drag** | Orbit 3D camera around active target |
| **Right Click + Drag** | Pan camera across campus |
| **Scroll Wheel / Pinch** | Smooth zoom in / out |
| **ArrowRight / ArrowLeft** | Next / previous stop on Guided Tour |
| **Space** | Pause / resume active Guided Tour auto-advance |
| **Escape** | Close District Info Drawer and return to Campus Overview |

---

## Technology Stack

- **Framework**: React 19 + TypeScript (`~6.0`) + Vite 8
- **3D Engine**: Three.js (`^0.187`), `@react-three/fiber`, `@react-three/drei`
- **Animation & Motion**: GSAP + ScrollTrigger, Framer Motion
- **Styling & Icons**: Tailwind CSS v4, Lucide React

---

## Local Development

```bash
# Install dependencies
npm install

# Start Vite development server (configured for http://localhost:5174)
npm run dev

# Run ESLint checks
npm run lint

# Typecheck and create production bundle in dist/
npm run build

# Preview built production bundle locally
npx vite preview --port 5174
```

The development server is pinned in `vite.config.ts` to `port: 5174` (`strictPort: true`).

---

## 3D Model Attribution

All external GLB models reside in `public/models/` and are documented in [`public/models/ATTRIBUTION.md`](./public/models/ATTRIBUTION.md):

- **Deep Space Network 70-Meter Antenna Dish** (`public/models/aerospace/70_meter_dish.glb`) — NASA / JPL (Public Domain)
- **James Webb Space Telescope (JWST)** (`public/models/aerospace/jwst.glb`) — NASA / GSFC (Public Domain)
- **Mars 2020 Perseverance Rover** (`public/models/robotics/perseverance_rover.glb`) — NASA / JPL-Caltech (Public Domain)

For custom asset integration conventions, see [`docs/3D_ASSET_GUIDE.md`](./docs/3D_ASSET_GUIDE.md).

---

## Deployment

The production build outputs a static bundle to `dist/` via `npm run build` (`tsc -b && vite build`), compatible with Vercel, Netlify, Cloudflare Pages, or any static CDN:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
