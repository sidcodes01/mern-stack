const getPost = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    if (!res.ok) throw new Error(`Masla: ${res.status}`);

    const data = await res.json();
    console.log(data.title);
  } catch (err) {
    console.log(err.message);
  }
};

await getPost();

export const getWeather = async (latitude, longitude, city) => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Weather API masla: ${res.status}`);

    const data = await res.json();
    const temp = data.current.temperature_2m;

    console.log(`${city} ka temperature: ${temp}°C`);
    return temp;
  } catch (err) {
    console.log(err.message);
  }
};

await getWeather(31.55, 74.34, "Lahore");
await getWeather(24.86, 67.01, "Karachi");