const apiKey = "863242cfb2b1d357e6093d9a4df19a4b";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=bangalore";

async function checkweather(){
    const response = await fetch(apiURL + `&appid=${apiKey}`);
    let data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = data.main.temp;
    document.querySelector(".humidity").innerHTML = data.main.humidity;
    document.querySelector(".wind").innerHTML = data.wind.speed;
}

checkweather();