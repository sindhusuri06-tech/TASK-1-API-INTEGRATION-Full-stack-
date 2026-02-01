function getWeather() {
  fetch("https://api.open-meteo.com/v1/forecast?latitude=13.08&longitude=80.27&current_weather=true")
    .then(response => response.json())
    .then(data => {
      document.getElementById("output").innerHTML =
        "Temperature: " + data.current_weather.temperature + "°C";
    })
    .catch(error => {
      document.getElementById("output").innerHTML = "Error fetching data";
    });
}
