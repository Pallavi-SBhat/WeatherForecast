const ForecastCard = ({ forecast }) => {
  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/30">
      <h3 className="text-2xl font-bold text-white mb-6">5-Day Forecast</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur rounded-2xl p-4 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            <div className="text-white/80 font-medium mb-2">{day.date}</div>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              className="w-16 h-16 mx-auto"
            />
            <div className="text-2xl font-bold text-white mb-1">
              {day.temperature}°C
            </div>
            <div className="text-white/70 text-sm capitalize mb-2">
              {day.description}
            </div>
            <div className="text-white/60 text-xs">
              {day.temp_min}° / {day.temp_max}°
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastCard;
