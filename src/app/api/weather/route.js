export async function GET() {
  const apiKey = "27cc2611ab7078e8685894ebddde28c1";   
  const city = "Dublin";               

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    return Response.json({
      temp: data.main.temp,
      desc: data.weather[0].description,
      icon: data.weather[0].icon
    });

  } catch (error) {
    console.error("Weather API error:", error);
    return Response.json({ error: "weather_failed" });
  }
}
