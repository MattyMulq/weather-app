<!DOCTYPE html>
<html>
<head>
  <title>Buggy SF Weather</title>
  <style>
    body {
      font-family: Arial;
      background: #dff3ff;
      text-align: center;
      padding-top: 60px;
    }
    .card {
      background: white;
      padding: 25px;
      border-radius: 12px;
      display: inline-block;
      box-shadow: 0 4px 12px #aaa;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>🐛 San Francisco Weather</h1>
    <h2 id="time">Loading time...</h2>
    <h2 id="weather">Loading weather...</h2>
  </div>

  <script>
    const weatherEl = document.getElementById("weather");
    const timeEl = document.getElementById("time");

    function updateTime() {
      const now = new Date();

      // BUG: Uses user's local time instead of San Francisco time
      timeEl.textContent = "Local time: " + now.toLocaleTimeString();
    }

    async function getWeather() {
      try {
        const lat = 37.7749;
        const lon = -122.4194;

        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );

        const data = await res.json();

        // BUG: Open-Meteo returns Celsius, but this labels it Fahrenheit
        const temp = data.current_weather.temperature;
        const wind = data.current_weather.windspeed;

        weatherEl.textContent = `${temp}°F and wind ${wind} mph`;
      } catch (err) {
        weatherEl.textContent = "Weather broke 🐞";
      }
    }

    updateTime();
    setInterval(updateTime, 1000);

    getWeather();

    // BUG: Weather only loads once and never refreshes
  </script>
</body>
</html>
