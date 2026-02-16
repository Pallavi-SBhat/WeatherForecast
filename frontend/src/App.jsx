import { useState } from 'react';
import { Search, MapPin, Loader2, CloudRain } from 'lucide-react';
import { fetchWeather, fetchForecast } from './services/weatherService';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');

    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchWeather(city),
        fetchForecast(city),
      ]);
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError('City not found. Please try again.');
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <CloudRain className="w-12 h-12 text-white mr-3" />
            <h1 className="text-5xl font-bold text-white">Weather Forecast</h1>
          </div>
          <p className="text-white/80 text-lg">Get accurate weather forecasts for any city</p>
        </div>

        <form onSubmit={handleSearch} className="mb-8">
          <div className="bg-white/20 backdrop-blur-lg rounded-full p-2 shadow-2xl border border-white/30 flex items-center max-w-2xl mx-auto">
            <MapPin className="w-6 h-6 text-white/70 ml-4" />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/60 px-4 py-3 text-lg"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-white text-blue-500 rounded-full px-6 py-3 font-semibold hover:bg-blue-50 transition-all duration-300 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Search</span>
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="bg-red-500/20 backdrop-blur-lg border border-red-300/50 rounded-2xl p-4 mb-8 text-center">
            <p className="text-white font-medium">{error}</p>
          </div>
        )}

        {weather && (
          <div className="animate-fade-in">
            <WeatherCard weather={weather} />
          </div>
        )}

        {forecast.length > 0 && (
          <div className="animate-fade-in">
            <ForecastCard forecast={forecast} />
          </div>
        )}

        {!weather && !loading && !error && (
          <div className="text-center py-16">
            <CloudRain className="w-24 h-24 text-white/40 mx-auto mb-4" />
            <p className="text-white/70 text-xl">Search for a city to see the weather forecast</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
