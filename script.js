// Get the API key from OpenWeatherMap Dashboard
const apiKey = "95d8ce976bda9da1787039ac74527046";
const city = "London";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric";

// API call using the fetch() function
fetch(apiUrl)
  .then((response) => {
    // check if the response was succesful
    if (!response.ok) {
      throw new Error("HTTP error! Status: ${response.status}");
    }
    // Parse the JSON data from the response
    return response.json();
  })
  .then((data) => {
    // Once the data is received, Log it to the console
    console.log("Weather data for" + city + ":", data);

    // Pulling specific data from the response
    const temperature = data.main.temp;
    const description = data.weather[0].description;
    const humidity = data.main.humidity;

    console.log("Current temperature: ${temperature} deg C");
    console.log("Weather description: ${description}");
    console.log("Humidity: ${humidity}%");
  })
  .catch((error) => {
    // if there is an error with the req, log it here
    console.error("Fetch error:", error);
  });
