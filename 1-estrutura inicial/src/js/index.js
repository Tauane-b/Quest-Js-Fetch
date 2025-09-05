import { getUser } from "./services/user.js";
import { getRepositories } from "./services/repositories.js";
import { user } from './objects/user.js';
import { screen } from "./objects/screen.js";
import {getEvents} from './services/events.js';

const GITHUB_TOKEN = '';

async function fetchWithAuth(url) {
  const headers = GITHUB_TOKEN ? { Authorization: `token ${GITHUB_TOKEN}` } : {};
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`Erro ao acessar ${url}: ${response.status}`);
  return response.json();
}

document.getElementById('btn-search').addEventListener('click', () => {
  const userName = document.getElementById('input-search').value
  if (validateEmptyInput(userName)) return
    getUserData(userName)
});



document.getElementById('input-search').addEventListener('keyup', (e) => {
  const userName = e.target.value
  const key = e.which || e.keyCode
  const isEnterKeypressed = key === 13
  if (isEnterKeypressed) {
    if (validateEmptyInput(userName)) return
    getUserData(userName)
  }

})
function validateEmptyInput(userName) {
  if (userName.length === 0) {
    alert('Preencha o campo com o nome do Usuario do GitHub')
    return true
  }
}

async function getUserData(userName) {
  try {

    const userResponse = await getUser(userName);
    if (userResponse.message === "Not Found") {
      screen.renderNotFound();
      return;
    }

 
    const repositoriesResponse = await getRepositories(userName);


    const eventsResponse = await getEvents(userName);


    user.setInfo(userResponse);
    user.setRepositories(repositoriesResponse);
    screen.renderUser(user);
    screen.renderEvents(eventsResponse);

  } catch (err) {
    console.error(err);
    alert('Erro ao buscar dados do GitHub. Verifique se o usuário existe ou se atingiu o limite de requisições.');
  }
}


