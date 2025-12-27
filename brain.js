async function getWeather(){
    const city = document.getElementById("city").value;
    const apiKey = "YOUR_API_KEY_ARE HERE";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    document.getElementById("result").innerHTML = "Fetching weather...";

    try {
        const response = await fetch(url);
        console.log(url);
        // console.log(response);
        const data = await response.json();

        if (data.cod === 200) {
            displayWeather(data);
        } else {
            document.getElementById("result").innerHTML = "City Not Found!"
        }
    } catch (error) {
        console.error(error)
        document.getElementById("result").innerHTML = "Error Fetching Data!!"
    }
}

function displayWeather(data){
    const temp = Math.round(data.main.temp);
    const humidity = data.main.humidity;
    const feelsLike = data.main.feels_like;
    const windSpeed = data.wind.speed;
    const condition = data.weather[0].description;
    const icon = data.weather[0].icon;

    document.getElementById("result").innerHTML = `
    <h2>${data.name}</h2>
    <p> Temperature: <b>${temp} °C</b> </p>
    <p> Condition: <b>${condition}</b> </p>
    <p> Humidity: <b>${humidity}%</b> </p>
    <p> Feels Like: <b>${feelsLike}°C</b> </p>
    <p> Wind Speed: <b>${windSpeed} m/s</b> </p>
    <img src= "https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon>
    `;
}
