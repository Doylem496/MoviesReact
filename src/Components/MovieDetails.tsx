import { useState, useEffect } from 'react'
import {useParams} from "react-router";
import type { Movie, Genre, CriticReview, AudienceRating } from "../types"





export default function MovieDetails() {

    
    const id = useParams().id
 

    return(
        <>
        
        <h1 className="text-2xl font-bold mb-4 bg-red-500 text-white p-2">Ripe Melons</h1>
        <main className = "mb-4 bg-green-400 text-grey-800 p-4">
            <div>
            <p className="p-4">Movie ID: {id}</p>    
            
        
                
        </div>
        </main>
        <footer className="bg-gray-800 text-white p-4">
            Copyright Melon Media Group 2026
        </footer>
        </>

    )

    
}