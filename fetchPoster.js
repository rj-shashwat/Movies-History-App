fetch('https://www.omdbapi.com/?t=Avengers:+Doomsday&apikey=e3a96d78')
  .then(r => r.json())
  .then(data => {
    console.log(data.Poster);
  });
