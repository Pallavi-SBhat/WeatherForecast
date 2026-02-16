import { Droplets, Wind, Gauge } from 'lucide-react';

const WeatherCard = ({ weather }) => {
  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/30 mb-8">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <div className="flex-1 text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-4xl font-bold text-white mb-2">
            {weather.city}, {weather.country}
          </h2>
          <p className="text-white/80 text-lg capitalize mb-4">
            {weather.description}
          </p>
          <div className="flex items-center justify-center md:justify-start">
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
              alt={weather.description}
              className="w-32 h-32"
            />
            <div className="ml-4">
              <div className="text-7xl font-bold text-white">
                {weather.temperature}°C
              </div>
              <div className="text-white/70 text-sm">
                Feels like {weather.feels_like}°C
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 w-full md:w-auto">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-4 text-center">
            <Droplets className="w-8 h-8 text-white/80 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{weather.humidity}%</div>
            <div className="text-white/70 text-sm">Humidity</div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-4 text-center">
            <Wind className="w-8 h-8 text-white/80 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{weather.windSpeed} m/s</div>
            <div className="text-white/70 text-sm">Wind</div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-4 text-center">
            <Gauge className="w-8 h-8 text-white/80 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{weather.pressure} hPa</div>
            <div className="text-white/70 text-sm">Pressure</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
