// Settings for the page. Nothing secret goes here, because anyone can read this file.
const CONFIG = {
  // Step 8: paste your Edge Function URL between the quotes.
  FUNCTION_URL: "https://exliteabcvzstgwkytjo.supabase.co/functions/v1/swift-api",
  // Step 3 uses made-up quakes. It switches to real data once FUNCTION_URL is filled in.
  REFRESH_SECONDS: 60,          // USGS updates about every minute
  HOME: { name: "Dhahran", lat: 26.29, lng: 50.11 }
};
