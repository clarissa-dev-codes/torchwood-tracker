# Torchwood Three // Orbital Defense Scanner

A browser-based *Doctor Who* themed orbital monitoring terminal powered by real-time telemetry from NASA's Near-Earth Object Web Service (NeoWs) API.

[**Live Demo here**](https://clarissa-dev-codes.github.io/torchwood-tracker/)

## Overview

Modeled after a Torchwood Three deep-space defense console, this web application queries live NASA asteroid tracking data for any selected date and classifies approaching objects using *Doctor Who* lore. Potentially hazardous near-Earth objects are flagged as possible Cyberman or Dalek fleet movements, plotted in red on a live orbital radar, and trigger a synthesized Eleventh Doctor-era TARDIS Cloister Bell alarm.

## Features

- **Live NASA NeoWs Telemetry:** Fetches real-time asteroid names, estimated maximum diameters, approach velocities, and miss distances in both kilometers and lunar distances.
- **Interactive Orbital Proximity Radar:** Dynamically plots detected near-Earth objects around Earth using polar-to-Cartesian coordinate mapping, scaled lunar distances, and CSS keyframe sweep animations.
- **Time-Vortex Date Picker:** Scan any past or future date on the calendar to inspect historical or upcoming near-Earth approaches.
- **Hostile Fleet Filter:** Toggle between all detected space debris and potentially hazardous objects only.
- **Web Audio API Synthesizer:** Generates retro console scanning tones and a multi-harmonic, double-toll TARDIS Cloister Bell alert directly in the browser without external audio files.
- **NASA JPL Trajectory Links:** Direct links to NASA Jet Propulsion Laboratory orbital diagrams for every detected object.
- **Standalone Visitor Counter:** Includes a reusable `visitor-counter.js` module designed to track terminal access counts across static GitHub Pages deployments.

## Tech Stack

- HTML5
- CSS3 (Keyframe Animations, Radial Gradients)
- Vanilla JavaScript (ES6+, Fetch API, Web Audio API)
- NASA Open APIs (NeoWs)
- CountAPI (Static Hit Tracking)
- Hosted via GitHub Pages

## Project Structure

```text
torchwood-tracker/
├── index.html
├── style.css
├── app.js
├── visitor-counter.js
└── README.md
```

## Setup and Usage

1. Visit the live deployment at https://clarissa-dev-codes.github.io/torchwood-tracker/ or clone this repository and open `index.html` in any modern web browser.
2. Select a target date in the **Temporal Coordinates** field and click **Initiate Deep Space Scan**.
3. Hover over any blip on the orbital radar to inspect its designation and lunar miss distance, or use the checkboxes to isolate hostile fleets and toggle audio synthesis.

*Note: This project uses NASA's public `DEMO_KEY` for client-side requests, which allows up to 30 requests per hour per IP address.*

## Disclaimer

This is a non-commercial, fan-made educational project. *Doctor Who* and *Torchwood* are trademarks of the BBC. Space telemetry data is provided courtesy of NASA's Open APIs.
