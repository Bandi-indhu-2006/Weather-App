const input = document.getElementById("enter");
const btn = document.getElementById("btn");
const area = document.getElementById("area");

const API_KEY = "H5GAGSEEPVP8K6ER49SUB8GC6";
btn.addEventListener("click", async function () {

    let city = input.value.trim();
    if (city === "") return;

    try {
        // build URL
        let url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${API_KEY}`;

        // fetch data
        let response = await fetch(url);
        let data = await response.json();

        // extract values
        let cityName = data.resolvedAddress;
        let temp = data.days[0].temp;
            let tempC = (temp - 32) * 5 / 9;
            tempC = tempC.toFixed(1);
        let condition = data.days[0].conditions;

        // display
        area.innerHTML = `
            <h2>${cityName}</h2>
            <p>Temperature: ${tempC}°C</p>
            <p>Condition: ${condition}</p>
        `;

    } catch (error) {
        area.innerHTML = "City not found ❌";
    }

});