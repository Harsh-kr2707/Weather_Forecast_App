async function getWeather() {

    const city = document.getElementById("locationInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "dc624bf30b944292b2955214261902";
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerText =
            data.location.name + ", " + data.location.country;

        document.getElementById("temperature").innerText =
            "Temperature: " + data.current.temp_c + "°C";

        document.getElementById("condition").innerText =
            "Condition: " + data.current.condition.text;

    } catch (error) {
        alert("Error: " + error.message);
    }
}
