# Earthquake Watch

A 3D globe of recent earthquakes. Hover a dot to see its place, magnitude, depth and time.

- **API:** USGS Earthquake Feeds (stored as the `API_URL` secret in Supabase)
- **Edge Function:** `live-data` keeps place, magnitude, depth, time and coordinates
- **Refresh:** every 60 seconds, paused when the tab is hidden
- **Extension (Level 1):** distance from each quake to Dhahran, closest one highlighted
- **Built with:** globe.gl
