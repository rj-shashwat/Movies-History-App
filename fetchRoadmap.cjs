const fs = require('fs');

const movies = [
  "Captain America: The First Avenger",
  "Captain Marvel",
  "Iron Man",
  "Iron Man 2",
  "The Incredible Hulk",
  "Thor",
  "The Avengers",
  "Iron Man 3",
  "Thor: The Dark World",
  "Captain America: The Winter Soldier",
  "Guardians of the Galaxy",
  "Avengers: Age of Ultron",
  "Ant-Man",
  "Captain America: Civil War",
  "Doctor Strange",
  "Guardians of the Galaxy Vol. 2",
  "Spider-Man: Homecoming",
  "Thor: Ragnarok",
  "Black Panther",
  "Avengers: Infinity War",
  "Ant-Man and the Wasp",
  "Avengers: Endgame",
  "Spider-Man: Far From Home"
];

async function fetchIds() {
  let ids = [];
  for (let m of movies) {
    try {
      let res = await fetch('https://www.omdbapi.com/?t=' + encodeURIComponent(m) + '&apikey=e3a96d78');
      let data = await res.json();
      if (data.Response === 'True') {
        ids.push(data.imdbID);
        console.log("Found:", data.Title, data.imdbID);
      } else {
        console.log("Not found:", m);
      }
    } catch(e) { console.log(e); }
  }
  
  let content = `export const roadmaps = [
  {
    id: "doomsday",
    title: "Road to Avengers: Doomsday",
    description: "The complete chronological viewing order leading up to Avengers: Doomsday. Follow the Marvel saga from the very beginning.",
    image: "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
    items: ${JSON.stringify(ids)}
  }
];
`;
  fs.writeFileSync('src/roadmaps.js', content);
  console.log("Done");
}

fetchIds();
