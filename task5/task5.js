// Initial movie list
let movies = ["Inception", "Interstellar", "The Dark Knight", "Tenet"];

// 1. Add new movies using push()
movies.push("Dunkirk");
movies.push("Memento");

// 2. Remove the last movie using pop()
movies.pop(); // removes "Memento"

// 3. Remove the first movie using shift()
movies.shift(); // removes "Inception"

// 4. Add a featured movie at the beginning using unshift()
movies.unshift("The Prestige");

// 5. Replace one movie using splice()
movies.splice(2, 1, "Batman Begins"); // replaces "The Dark Knight" with "Batman Begins"

// Display current movies
const movieList = document.getElementById("movieList");
movies.forEach(movie => {
  const li = document.createElement("li");
  li.textContent = movie;
  movieList.appendChild(li);
});

// Ratings array
const ratings = [8.8, 8.6, 9.0, 7.5, 8.2];

// 6. Sort ratings in descending order
ratings.sort((a, b) => b - a);

// Display ratings
const ratingList = document.getElementById("ratingList");
ratings.forEach(rating => {
  const li = document.createElement("li");
  li.textContent = rating;
  ratingList.appendChild(li);
});

// 7. Check whether a movie exists using includes()
const searchMovie = "Tenet";
const exists = movies.includes(searchMovie);

document.getElementById("movieExists").textContent =
  exists ? `${searchMovie} exists in the collection.` : `${searchMovie} not found.`;