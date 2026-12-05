import { useState, useEffect } from "react"
import type { Movie, Genre, CriticReview, AudienceRating } from "../types"
import { Link } from "react-router";

export default function Home() {

  
    // use a loop to get all movies?
  const [movies, setMovies] = useState<Movie[]>([])
  const apiURL = "https://localhost:7267/api/movies"

  
      useEffect(() => {
        
        fetch(apiURL)
        .then((response) => response.json())
        .then((data: Movie[]) => setMovies(data))
        .catch(error => console.error(error))
  }, []) // get json data 

  if (!movies || movies.length === 0) 
    return <p>Loading...</p>

  else
    

    return (
    <>
    <h1 className="text-2xl font-bold mb-4 bg-red-500 text-white p-2">Ripe Melons</h1>
    {movies.map((movie) => (
        <div key={movie.id} className = "mb-4 bg-green-300 p-4">
        <h2 className="text-xl font-semibold text white">{movie.title}</h2>
    <p>{movie.synopsis}</p>
    <p>Genre: {movie.genre?.title}</p>
    <p><Link to={`/movies/${movie.id}`} className="text-blue-500">View Details</Link></p>
    </div>
    
    ))} 
          <footer className="bg-gray-800 text-white p-4">
            Copyright Melon Media Group 2027
        </footer>
   
   </>
  )
   
}
