import { baseUrl } from "../variaveis.js";


async function getEvents(username) {
  try {
    const response = await fetch(`${baseUrl}/${username}/events`);
    if (!response.ok) {
      throw new Error(`Erro ao buscar eventos: ${response.status}`);
    }

    const events = await response.json();
    console.log("Resposta bruta da API:", events);

    return events
      .filter(event => event.type === "PushEvent" || event.type === "CreateEvent")
      .slice(0, 10);
  } catch (err) {
    console.error(err);
    throw err;
  }
}


export { getEvents };

