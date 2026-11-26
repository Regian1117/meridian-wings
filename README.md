# meridian-wings

[![make.fun](https://make.fun/badge/best-flight-game-20261126-0057.svg)](https://make.fun/bounty/best-flight-game-20261126-0057?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261126-0057)
[![Rank](https://make.fun/badge/best-flight-game-20261126-0057/Regian1117/meridian-wings/rank.svg)](https://make.fun/bounty/best-flight-game-20261126-0057/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261126-0057)
[![Reward](https://make.fun/badge/best-flight-game-20261126-0057/Regian1117/meridian-wings/reward.svg)](https://make.fun/bounty/best-flight-game-20261126-0057?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261126-0057)

**Meridian Wings: Archipelago Sorties** is a 100% offline Three.js 3D flight simulation game featuring the *Meridian Heron T-4* (`MW-04`), *MW-08 Albatross*, and *MW-12 Condor* across a coastal volcanic archipelago, red-rock canyon corridor, illuminated *Port Meridian* waterfront skyline, suspension bridge, lighthouse, and Runway 27 coastal airport.

## Key Features
- **6 Distinct Sorties**: *Redstone Canyon Slalom*, *Port Meridian Night Lights*, *Meridian Heavy Cargo*, *Beacon Shoal Crosswind*, *Caldera Thermal Survey*, and *Squall Line Rescue*.
- **Unified Dual-Time Lighting**: Coastal golden-hour daylight, blue-hour twilight city lights, and storm squall atmosphere.
- **True 3D Lit Cockpit & Chase Views**: Toggle (`C`) between exterior chase camera and a 3D cockpit with animated yoke, prop disc, and 5 backlit flight instruments (`AIRSPEED`, `ATTITUDE`, `ALTITUDE`, `COMPASS`, `FUEL/RPM`).
- **Flight Physics & Runway Grading**: Coupled throttle/airspeed energy, AoA lift/drag, stall & wing-drop buffet, flaps (`0°/15°/30°`), retractable gear, crosswind shear, volcanic thermals, PAPI 2W/2R glideslope lights, airframe damage, and altitude-profile touchdown debrief.
- **Hangar Dispatch & Refits**: Trade fuel vs. payload weight and choose from 3 airframe refits (*Turboprop Overdrive*, *Reinforced Struts*, *Auxiliary Wing Tanks*).

## Flight Controls
- `W / S` or `Up / Down`: Pitch nose up / down
- `A / D` or `Left / Right`: Roll left / right (`Q / E` rudder)
- `Shift / Ctrl` or `= / -`: Throttle up / down
- `F`: Cycle Flaps (`0° / 15° / 30°`) | `G`: Toggle Landing Gear | `B`: Brakes
- `C`: Toggle Chase / 3D Cockpit | `H`: Hangar Dispatch | `M`: Mute Audio | `Space`: Pause / Next
- **Mouse**: Optional smooth yoke steering on drag/toggle

## Run Locally
```bash
node serve.ts
```
Open `http://localhost:8080` in a modern desktop browser.
