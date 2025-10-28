const searchBtn = document.getElementById("searchBtn");
const locationInput = document.getElementById("locationInput");

// Weather icons
const icons = {
  sunny: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
  cloudy: "https://cdn-icons-png.flaticon.com/512/1163/1163661.png",
  rainy: "https://cdn-icons-png.flaticon.com/512/1163/1163624.png",
};

// Function to update date and time
function getCurrentDateTime() {
  const now = new Date();
  const options = {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
  };
  return now.toLocaleDateString("en-US", options);
}

// On click search
searchBtn.addEventListener("click", () => {
  const location = locationInput.value.trim();
  if (!location) {
    alert("Please enter a location!");
    return;
  }

  // Randomize temperature for demo
  const tempC = Math.floor(Math.random() * 40);
  const tempF = Math.round((tempC * 9) / 5 + 32);

  // Select weather based on temperature
  let condition = "";
  let icon = "";
  if (tempC < 15) {
    condition = "Rainy";
    icon = icons.rainy;
  } else if (tempC < 28) {
    condition = "Cloudy";
    icon = icons.cloudy;
  } else {
    condition = "Sunny";
    icon = icons.sunny;
  }

  // Update UI
  document.getElementById("cityName").textContent = location;
  document.getElementById("locationText").textContent = location;
  document.getElementById("dateTime").textContent = getCurrentDateTime();
  document.getElementById("tempC").textContent = `${tempC}°C`;
  document.getElementById("tempF").textContent = `${tempF}°F`;
  document.getElementById("weatherCondition").textContent = condition;
  document.getElementById("humidity").textContent = `${Math.floor(Math.random() * 50) + 40}%`;
  document.getElementById("precip").textContent = `${Math.floor(Math.random() * 10)}%`;
  document.getElementById("wind").textContent = `${(Math.random() * 10 + 2).toFixed(1)} km/h`;
  document.getElementById("weatherImg").src = icon;
});
