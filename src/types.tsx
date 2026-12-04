


export interface Movie {
    id: number
    title: string
    genreId: number
    genre: Genre
    audienceRatingId: number
    audienceRating: AudienceRating
    criticReviews?: CriticReview[]
    releaseDate: string // or datetime?
    runtimeMinutes: number
    originCountry: string
    language: string
    synopsis: string
    imageURL: string

}

export interface Genre{
    id: number
    title: string
    movies?: Movie[]


}

export interface AudienceRating{
    id: number
    title: string
    movies?: Movie[]
}

export interface CriticReview{
    id: number
    movieId: number
    movie: Movie
    description: string
    starRating: number
    isPublidshed: boolean
    createdBy: string
    createdDate: string

}

