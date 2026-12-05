import { useState, useEffect } from 'react'
import {useParams} from "react-router";
import type { Movie, Genre, CriticReview, AudienceRating } from "../types"





export default function MovieDetails() {

    
    const id = useParams().id
    //const [movies, setMovies] = useState<Movie[] | null>(null)

   
    // const apiURL = "https://localhost:7267/api/movies"


    //     useEffect(() => {
        
    //     fetch(apiURL)
    //     .then((response) => response.json())
    //     .then((data: Movie[]) => setMovies(data))
    //     .catch(error => console.error(error))
    // }, []) // get json data 

    // if (!movies || movies.length === 0) 
    // return <p>Loading...</p>

    //else

    return(
        <>
        
        <h1 className="text-2xl font-bold mb-4 bg-red-500 text-white p-2">Movie Details</h1>
        <main className = "mb-4 bg-green-200 text-grey-800 p-4">
            <div>
            <p className="p-4">Movie ID: {id}</p>    
            
        
                
        </div>
        </main>
        <footer className="bg-gray-800 text-white p-4">
            Copyright Melon Media Group 2027
        </footer>
        </>

    )

    
}