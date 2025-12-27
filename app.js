const searchForm = document.querySelector("form");
const movieContainer = document.querySelector(".movie-container");
const inputBox = document.querySelector(".inputBox");

let getMovieInfo = async (movie) => {
  try {
  showLoader();
  const myApiKey = "98e50e29";
  const url = `http://www.omdbapi.com/?i=tt3896198&apikey=${myApiKey}&t=${movie}`;
  const response = await fetch(url);
  if(!response.ok){
    throw new Error("unable to fetch Movie")
  }
  const data = await response.json();
  showMovieData(data);
    
  } catch (error) {
    showErrorMessage("No Movie Found")
  }
};
const showLoader = () => {
  movieContainer.classList.add("noBackground");
  movieContainer.innerHTML = `<div class="loader"></div>`;
};
const showMovieData = (data) => {
  movieContainer.innerHTML = "";
  movieContainer.classList.remove("noBackground");

  const { Title, imdbRating, Genre, Released, Runtime, Actors, Plot, Poster } =
    data;
  const movieElement = document.createElement("div");
  movieElement.classList.add("movie-info");
  movieElement.innerHTML = `<h2>${Title}</h2> <p><strong>Rating: &#11088;</strong>${imdbRating}</p>`;
  const movieGenreElement = document.createElement("div");
  movieGenreElement.classList.add("movie-genere");
  Genre.split(",").forEach((element) => {
    const p = document.createElement("p");
    p.innerText = element;
    movieGenreElement.appendChild(p);
  });

  movieElement.appendChild(movieGenreElement);
  movieElement.innerHTML += `<p><strong>Released Date:</strong>${Released}</p>
  <p><strong>Duration:${Runtime}</strong></p>
  <p><strong>Cast:${Actors}</strong></p>
  <p><strong>Plot:${Plot}</strong></p>`;
  
  const moviePosterElement = document.createElement("div");
  moviePosterElement.classList.add("movie-poster");
  moviePosterElement.innerHTML = `<img src="${Poster}"/>`;

  movieContainer.appendChild(moviePosterElement);

  movieContainer.appendChild(movieElement);
};
const showErrorMessage=(message)=>{
   movieContainer.innerHTML=`${message}`;
     movieContainer.classList.add("noBackground");
}

const handleSubmissionForm=(e)=>{
 e.preventDefault();
  const movieName = inputBox.value.trim();
  // console.log(inputBox.value);
  if (movieName !== "") {
    showErrorMessage("Fetching Movie Information")
    getMovieInfo(movieName);
  }else{
   showErrorMessage("Enter Your Movie Name To Get Movie Information");
  }
}

searchForm.addEventListener("submit",handleSubmissionForm);
