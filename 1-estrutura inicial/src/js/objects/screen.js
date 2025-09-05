const screen = {
  userProfile: document.querySelector('.profile-data'),

  renderUser(user) {
    this.userProfile.innerHTML = `
      <div class="info">
        <img src="${user.avatarUrl}" alt="Foto do perfil do usuário" />
        <div class="data">
          <h1>${user.name ?? 'Não possui nome cadastrado 😭'}</h1>
          <p>${user.bio ?? 'Não possui bio cadastrada 😭'}</p>
          <p>👥 Seguidores: ${user.followers}</p>
          <p>➡️ Seguindo: ${user.following}</p>
        </div>
      </div>
    `

    if (user.repositories.length > 0) {
      const repositoriesItens = user.repositories.map(repo => `
        <li>
          <a href="${repo.html_url}" target="_blank">${repo.name}</a>
          <p>
            ⭐ ${repo.stargazers_count} | 
            🍴 ${repo.forks_count} | 
            👀 ${repo.watchers_count} | 
            💻 ${repo.language ?? "N/A"}
          </p>
        </li>
      `).join("")

      this.userProfile.innerHTML += `
        <div class="repositories section">
          <h2>Repositórios</h2>
          <ul>${repositoriesItens}</ul>
        </div>
      `
    }
  },

  renderEvents(events) {
    const eventsHtml = (!events || events.length === 0)
      ? '<li>Sem eventos recentes</li>'
      : events
          .filter(event => event.type === 'PushEvent' || event.type === 'CreateEvent')
          .slice(0, 10)
          .map(event => {
            if (event.type === 'PushEvent') {
              const repoName = event.repo.name
              const commitMessage = event.payload.commits?.[0]?.message ?? 'Sem mensagem de commit'
              return `<li>📦 ${repoName} → ${commitMessage}</li>`
            }
            if (event.type === 'CreateEvent') {
              return `<li>📂 ${event.repo.name} → Sem mensagem de commit</li>`
            }
          })
          .join('')

    this.userProfile.insertAdjacentHTML('beforeend', `
      <div class="events section">
        <h2>Últimos Eventos</h2>
        <ul>${eventsHtml}</ul>
      </div>
    `)
  }
}

export { screen }

