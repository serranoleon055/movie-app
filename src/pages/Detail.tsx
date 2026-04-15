import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"
import type { Movie } from "../types";



export const Detail = () => {

    const [movie, setMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {id} = useParams();
    const url = `https://api.themoviedb.org/3/movie/${id}?language=es-ES`;

    useEffect(() => {

        const fetchMovie = async()=>{

            try {
                setLoading(true);
                const response = await fetch(url, { headers: { Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}` } });
                const data = await response.json();
                setMovie(data);
            } catch (error) {
                setError('Error en el fetch')
            } finally{
                setLoading(false);
            }

        }

        fetchMovie();

    }, [])
    
    if(loading) return <p>Cargando...</p>
    if(error) return <p>{error}</p>
    if(!movie) return <p>Error 404</p>

    return (
        <div className="min-h-screen bg-gray-100">

            <header className="bg-white shadow-sm p-4 mb-6">
                <Link to={'/'} className="text-blue-600 hover:underline text-sm">← Volver</Link>
            </header>

            <main className="max-w-4xl mx-auto px-4">

                <div className="bg-white rounded-lg shadow overflow-hidden flex gap-8 p-6">
                    <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="w-64 rounded-lg shrink-0"/>
                </div>
                
                <div className="flex flex-col gap-3">
                    <h2 className="text-2xl font-bold text-gray-800">{movie.title}</h2>
                    
                    <div className="flex gap-4">
                        <p className="text-sm text-gray-400">{(movie.release_date).slice(0,4)}</p>
                        <p className="text-sm font-bold text-yellow-500">⭐ {(movie.vote_average).toFixed(1)}</p>
                    </div>

                    <p className="text-gray-600 leading-relaxed">{movie.overview}</p>
                </div>

            </main>

        </div>
    )
}
