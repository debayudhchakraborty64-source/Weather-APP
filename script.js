const weatherData = {

    kolkata: {
        temperature: 30,
        description: "Sunny",
        icon: "☀️",
        humidity: "65%",
        wind: "12 km/h",
        feelsLike: "32°C",
        clouds: "20%"
    },

    delhi: {
        temperature: 34,
        description: "Partly Cloudy",
        icon: "🌤️",
        humidity: "55%",
        wind: "15 km/h",
        feelsLike: "36°C",
        clouds: "35%"
    },

    mumbai: {
        temperature: 28,
        description: "Cloudy",
        icon: "☁️",
        humidity: "78%",
        wind: "18 km/h",
        feelsLike: "30°C",
        clouds: "70%"
    },

    bangalore: {
        temperature: 24,
        description: "Light Rain",
        icon: "🌦️",
        humidity: "72%",
        wind: "10 km/h",
        feelsLike: "25°C",
        clouds: "80%"
    },

    chennai: {
        temperature: 32,
        description: "Sunny",
        icon: "☀️",
        humidity: "70%",
        wind: "14 km/h",
        feelsLike: "35°C",
        clouds: "15%"
    },

    london: {
        temperature: 18,
        description: "Rainy",
        icon: "🌧️",
        humidity: "82%",
        wind: "14 km/h",
        feelsLike: "17°C",
        clouds: "90%"
    }
};


function searchWeather() {

    const input =
        document.getElementById("cityInput");

    const city =
        input.value.trim().toLowerCase();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    if (!weatherData[city]) {
        alert("Weather data not available for this city.");
        return;
    }

    const data = weatherData[city];

    document.getElementById("cityName").textContent =
        city.charAt(0).toUpperCase() + city.slice(1);

    document.getElementById("temperature").textContent =
        data.temperature;

    document.getElementById("description").textContent =
        data.description;

    document.getElementById("weatherIcon").textContent =
        data.icon;

    document.getElementById("humidity").textContent =
        data.humidity;

    document.getElementById("wind").textContent =
        data.wind;

    document.getElementById("feelsLike").textContent =
        data.feelsLike;

    document.getElementById("clouds").textContent =
        data.clouds;
}


document
    .getElementById("cityInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchWeather();
        }

    });