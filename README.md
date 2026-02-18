# Weather App - Weatherstack API

A modern, feature-rich React application that displays current weather, historical weather, marine weather, and 7-day forecasts using the Weatherstack API.

## 🌟 Features

### Core Features
- **Current Weather**: Real-time weather data with detailed information including temperature, humidity, wind speed, pressure, UV index, and air quality
- **Historical Weather**: View historical weather data for any date from July 2008 onwards
- **Marine Weather**: Get marine weather data including wave heights, swell information, and tide data by entering coordinates
- **7-Day Weather Forecast**: Extended forecast with daily weather predictions

### Enhanced Features
- **Unit Conversion**: Toggle between Metric (°C, km/h) and Imperial (°F, mph) units
- **Dark Mode**: Beautiful dark theme with smooth transitions
- **Favorite Locations**: Save and quickly access your favorite locations
- **Geolocation**: Auto-detect your current location with one click
- **Location Autocomplete**: Smart location search with autocomplete suggestions
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Weatherstack API key (get one at [weatherstack.com](https://weatherstack.com))

### Installation

1. Clone the repository:
```bash
git clone https://github.com/slakshmi2312/weather-app.git
cd weather-app
```

2. Install dependencies:
```bash
npm install
```

3. Configure API Key:
   - Open `src/services/weatherApi.js`
   - Replace `YOUR_API_KEY` with your Weatherstack API key (or update the existing key)

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📖 Usage

### Current Weather
1. Click on the "Current Weather" tab
2. Use the location search or click "Use My Location" for geolocation
3. View detailed weather information including:
   - Current temperature and "feels like" temperature
   - Weather conditions and icons
   - Wind speed and direction
   - Humidity, pressure, precipitation
   - UV index and visibility
   - Air quality (when available)
4. Click the heart icon to add location to favorites
5. View 7-day forecast below current weather

### Historical Weather
1. Click on the "Historical Weather" tab
2. Search for a location
3. Select a date (from July 2008 to yesterday)
4. Click "Get Historical Weather"
5. View historical weather data including min/max temperatures, sun hours, and more

### Marine Weather
1. Click on the "Marine Weather" tab
2. Enter latitude (-90 to 90) and longitude (-180 to 180)
3. Click "Get Marine Weather"
4. View marine data including:
   - Wave heights and swell information
   - Tide data (times and heights)
   - Hourly marine weather data
   - Water temperature

### Unit Conversion
- Toggle between Metric and Imperial units using the toggle at the top of each tab
- Your preference is saved automatically

### Dark Mode
- Click the "Dark Mode" toggle in the header to switch themes
- Your preference is saved automatically

### Favorite Locations
- Click the heart icon (❤️) on any current weather display to add to favorites
- Access your favorites from the list at the top of the Current Weather tab
- Click any favorite to quickly load its weather data

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Weatherstack API**: Weather data provider
- **CSS3**: Modern styling with gradients and animations
- **LocalStorage**: For persisting user preferences

## 📁 Project Structure

```
weather-app/
├── src/
│   ├── components/          # React components
│   │   ├── CurrentWeather.jsx
│   │   ├── HistoricalWeather.jsx
│   │   ├── MarineWeather.jsx
│   │   ├── WeatherForecast.jsx
│   │   ├── LocationAutocomplete.jsx
│   │   ├── UnitToggle.jsx
│   │   ├── DarkModeToggle.jsx
│   │   ├── GeolocationButton.jsx
│   │   ├── Favorites.jsx
│   │   └── FavoriteButton.jsx
│   ├── contexts/            # React context providers
│   │   └── AppContext.jsx
│   ├── services/            # API services
│   │   └── weatherApi.js
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🔑 API Configuration

The app uses the Weatherstack API. To use your own API key:

1. Sign up at [weatherstack.com](https://weatherstack.com)
2. Get your API access key from the dashboard
3. Update the `API_KEY` constant in `src/services/weatherApi.js`

## 📝 Features in Detail

### Weather Forecast
- 7-day extended forecast
- Daily min/max temperatures
- Weather icons and descriptions
- Precipitation probability
- Wind information

### Unit System
- **Metric**: Celsius (°C), Kilometers/Hour (km/h), Millimeters (mm)
- **Imperial**: Fahrenheit (°F), Miles/Hour (mph), Inches (in)
- Automatic conversion across all components

### Dark Mode
- Smooth theme transitions
- Persistent theme preference
- Optimized color schemes for readability

### Favorites
- Unlimited favorite locations
- Quick access sidebar
- Persistent storage using localStorage

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🙏 Acknowledgments

- [Weatherstack API](https://weatherstack.com) for providing weather data
- React team for the amazing framework
- Vite team for the excellent build tool

## 📧 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Made with ❤️ using React and Weatherstack API
