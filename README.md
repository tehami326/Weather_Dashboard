# 🌤️ WeatherScope — Weather Dashboard

A modern, responsive weather dashboard built with React, TypeScript, and Tailwind CSS. Features real-time weather data, air quality monitoring, and historical weather trends — all wrapped in a sleek dark UI.

---

## 📸 Preview

> Dashboard page with live weather cards, hourly charts, and air quality data.
> Historical page with date range picker and trend charts.

---

## ✨ Features

### 🏠 Dashboard Page
- 📍 Auto-detects user location via browser Geolocation API
- 🌡️ Current weather conditions (temperature, humidity, wind, UV index, sunrise/sunset)
- 🌫️ Real-time air quality data (PM10, PM2.5, CO, NO2, SO2)
- 📊 Interactive hourly charts:
  - Temperature
  - Humidity
  - Precipitation
  - Wind Speed
  - PM10 vs PM2.5 Air Quality
- ⏳ Animated dark skeleton loaders while data fetches
- ⚠️ Graceful error handling with styled banners

### 📅 Historical Page
- 🗓️ Custom date range picker (start & end date)
- ✅ Date validation — prevents invalid ranges
- 📈 Historical trend charts:
  - Temperature (Max / Min / Mean)
  - Precipitation
  - Wind Speed
- 💡 Hint message when no dates are selected yet

### 🎨 UI / UX
- 🌙 Full dark mode with glassmorphism design
- 📱 Fully responsive — iPhone SE → 4K desktop
- 🔢 Sticky glassmorphism navbar with tab switcher
- ✨ Subtle background glow (indigo + sky radial gradients)
- 🖱️ Custom thin dark scrollbar
- 🔍 Zoom/brush on all charts
- 💫 Hover lift animations on cards
- 🛡️ iPhone safe area support (notch + home bar)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Recharts | Interactive charts |
| Axios | API requests |
| Open-Meteo API | Weather data (free, no key needed) |
| Open-Meteo Archive API | Historical weather data |
| Open-Meteo Air Quality API | Air quality data |

---

## 📁 Project Structure
```
src/
├── components/
│   ├── charts/
│   │   ├── ChartWrapper.tsx              # Responsive chart container (fixes Recharts -1 bug)
│   │   ├── TemperatureChart.tsx
│   │   ├── HumidityChart.tsx
│   │   ├── PrecipitationChart.tsx
│   │   ├── WindChart.tsx
│   │   ├── AirQualityChart.tsx
│   │   ├── HistoricalTemperatureChart.tsx
│   │   ├── HistoricalPrecipitationChart.tsx
│   │   └── HistoricalWindChart.tsx
│   └── ui/
│       └── WeatherCard.tsx               # Stat card component
├── hooks/
│   ├── useGeolocation.ts                 # Browser geolocation hook
│   ├── useWeather.ts                     # Current weather data hook
│   ├── useAirQuality.ts                  # Air quality data hook
│   └── useHistorical.ts                  # Historical weather data hook
├── pages/
│   ├── Dashboard.tsx                     # Main dashboard page
│   └── Historical.tsx                    # Historical data page
├── services/
│   ├── weatherApi.ts                     # Open-Meteo forecast API
│   ├── airQualityApi.ts                  # Open-Meteo air quality API
│   └── archiveApi.ts                     # Open-Meteo archive API
├── App.tsx                               # Root component + navigation
└── index.css                             # Global dark styles
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd weatherscope
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

```

> ⚠️ When the browser asks for location permission — click **Allow**. The app uses your coordinates to fetch local weather data.

---

## 🌐 APIs Used

All APIs are **free** and require **no API key**.

### 1. Open-Meteo Forecast API
```
https://api.open-meteo.com/v1/forecast
```
Used for: current weather, hourly temperature, humidity, precipitation, wind speed, UV index, sunrise/sunset.

### 2. Open-Meteo Air Quality API
```
https://air-quality-api.open-meteo.com/v1/air-quality
```
Used for: hourly PM10, PM2.5, CO, NO2, SO2 readings.

### 3. Open-Meteo Archive API
```
https://archive-api.open-meteo.com/v1/archive
```
Used for: historical daily temperature, precipitation, and wind speed over a custom date range.

---

## 📱 Responsive Breakpoints

| Device | Screen Width | Layout |
|---|---|---|
| iPhone SE | 375px | 2-col card grid, charts scroll horizontally |
| iPhone Pro Max | 430px | 2-col card grid, charts scroll horizontally |
| iPad | 768px | 3–4 col card grid, charts full width |
| Desktop | 1280px+ | 5-col card grid, charts full width |

---

## 🐛 Known Issues & Fixes

### Recharts `width(-1) height(-1)` warning
**Cause:** `ResponsiveContainer` measures the DOM before it has real dimensions on first render.

**Fix:** `ChartWrapper.tsx` uses `requestAnimationFrame` to delay rendering until the DOM is fully painted:
```tsx
useEffect(() => {
  const id = requestAnimationFrame(() => setReady(true));
  return () => cancelAnimationFrame(id);
}, []);
```

### Date input appearance on iOS Safari
**Fix:** `color-scheme: dark` applied globally to all date inputs in `index.css`, ensuring the native date picker matches the dark theme on iPhone.

---

## 🏗️ Build & Deploy

### Build for production
```bash
npm run build
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or simply connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments on every push.

> ✅ No environment variables needed — all APIs are public and free.

---

## 🔮 Future Improvements

- [ ] City search by name (geocoding)
- [ ] 7-day forecast cards
- [ ] Weather alerts / notifications
- [ ] Temperature unit toggle (°C / °F)
- [ ] PWA support (offline mode + installable)
- [ ] Animated weather icons
- [ ] Dark/light mode toggle

---

## 👨‍💻 Author

**Muhammad Tehami**
- LinkedIn: https://www.linkedin.com/in/muhammadte26/

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">
  Built with ❤️ using React + TypeScript + Tailwind CSS
</div>