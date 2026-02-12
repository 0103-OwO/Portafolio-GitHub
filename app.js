const username = "0103-OwO";

const profileContainer = document.getElementById("profile");
const reposContainer = document.getElementById("repos-list");
const followersContainer = document.getElementById("followers-list");


fetch(`https://api.github.com/users/${username}`)
  .then(res => res.json())
  .then(data => {
    profileContainer.innerHTML = `
  <img src="${data.avatar_url}" alt="Avatar">

  <div class="header-info">
    <h1>${data.name || data.login}</h1>
    <p>${data.bio || "No Tiene Biografía D:"}</p>
    <p>${data.location || "No Proporciona Ubicación :("}</p>
  </div>
`;
  })
  .catch(error => console.error("Error perfil:", error));

fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner&direction=desc`)
  .then(res => res.json())
  .then(repos => {
    repos.forEach(repo => {
      const repoCard = document.createElement("div");
      repoCard.classList.add("repo-card");

      const projectLink = repo.homepage ? repo.homepage : repo.html_url;

      repoCard.innerHTML = `
  <h3>
    <a href="${projectLink}" target="_blank" rel="noopener noreferrer">
      ${repo.name}
    </a>
  </h3>
  <p>${repo.description || "Sin descripción"}</p>
`;

      reposContainer.appendChild(repoCard);
    });
  })
  .catch(error => console.error("Error repos:", error));

fetch(`https://api.github.com/users/${username}/followers?per_page=5`)
  .then(res => res.json())
  .then(followers => {
    followers.forEach(follower => {
      const img = document.createElement("img");
      img.src = follower.avatar_url;
      img.title = follower.login;
      followersContainer.appendChild(img);
    });
  })
  .catch(error => console.error("Error followers:", error));
