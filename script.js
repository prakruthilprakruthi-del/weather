const API_KEY = "1707ec1b6c01199061c03976de8998d1";

async function getWeather() {
    const city = document.getElementById("cityInput").value;
    if (!city) {
        alert("Please enter a city name");
        return;
    }

    // Current Weather API
    const currentURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    
    // 5-Day Forecast API
    const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;

    try {
        const currentResponse = await fetch(currentURL);
        const currentData = await currentResponse.json();

        const forecastResponse = await fetch(forecastURL);
        const forecastData = await forecastResponse.json();

        displayCurrentWeather(currentData);
        displayForecast(forecastData);
    } catch (error) {
        alert("Error fetching weather data");
    }
}

function displayCurrentWeather(data) {
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText =
        `🌡 Temperature: ${data.main.temp} °C`;
    document.getElementById("description").innerText =
        `🌥 Condition: ${data.weather[0].description}`;
    document.getElementById("humidity").innerText =
        `💧 Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").innerText =
        `💨 Wind Speed: ${data.wind.speed} m/s`;

    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

function displayForecast(data) {
    const forecastContainer = document.getElementById("forecast");
    forecastContainer.innerHTML = "";

    // Pick one forecast per day (every 8th data item)
    const dailyForecast = data.list.filter((item, index) => index % 8 === 0);

    dailyForecast.forEach(day => {
        const date = new Date(day.dt_txt).toDateString();

        const card = document.createElement("div");
        card.classList.add("forecast-card");

        card.innerHTML = `
            <h4>${date}</h4>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">
            <p>${day.weather[0].description}</p>
            <p>🌡 ${day.main.temp} °C</p>
            <p>💧 ${day.main.humidity}%</p>
        `;

        forecastContainer.appendChild(card);
    });
}
