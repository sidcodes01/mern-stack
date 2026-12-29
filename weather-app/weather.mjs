export const getWeather = async (latitude, longitude, city) => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Weather API masla: ${res.status}`);

    const data = await res.json();
    const temp = data?.current?.temperature_2m;

    if (typeof temp !== "number") {
      throw new Error(`${city} ka temperature data nahi mila`);
    }

    return temp;
  } catch (err) {
    return null;
    console.log(`${city} error: ${err.message}`);
  }
};