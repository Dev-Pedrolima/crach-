const linksSocialMedia = {
  github: 'Dev-Pedrolima',
  youtube: ' maykbrito',
  facebook: 'pedro.tomaz.756',
  instagram: 'pedrotomaz.dev'
}
function getGitHubProfileInfos() {
  const url = `https://api.github.com/users/${linksSocialMedia.github}`
  fetch(url)
    .then(Response => Response.json())
    .then(data => {
      username.textContent = data.name
      userBio.textContent = data.bio
      userphoto.src = data.avatar_url
    })
}
getGitHubProfileInfos()
