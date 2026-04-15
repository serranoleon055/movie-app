import type { Movie } from "../types";
import { useEffect, useState } from "react"




export const useMovies = (query: string) => {

    const url = query ? `https://api.themoviedb.org/3/search/movie?query=${query}&language=es-ES` : `https://api.themoviedb.org/3/movie/popular?language=es-ES&page=1`;

    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMovies = async() => {
            
            try {
                setLoading(true);
                const response = await fetch(url, { headers: { Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}` } });
                if(!response.ok){
                    throw new Error('Error al obtener peliculas');
                }
                const data = await response.json();
                setMovies(data.results);
            } catch (error) {
                setError('Salio mal');
            }finally{
                setLoading(false);
            }

        }
    
        if(!query){
            fetchMovies();
            return;
        }

        const timer = setTimeout(()=>{
            fetchMovies();
        } , 600 )

        return () => clearTimeout(timer);

    }, [query])


    
    
    return {
        movies,
        loading,
        error,
    }

}
