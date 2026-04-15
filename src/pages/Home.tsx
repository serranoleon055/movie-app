import { useMovies } from "../hooks/useMovies"
import { MovieCard } from "../components/MovieCard";
import { useState } from "react";





export const Home = () => {

    const [query, setQuery] = useState('');
    const {movies, loading, error} = useMovies(query);


    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow-sm p-4 mb-6">
                <h1 className="text-2xl font-bold text-gray-800">🎬 Movie App</h1>
            </header>

            <main className="max-w-6xl mx-auto px-4">

                <input 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar película..."
                    className="w-full p-3 rounded-lg border border-gray-300 mb-6 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                { loading && <p className="text-center text-gray-500">Cargando...</p> }
                { error && <p className="text-center text-red-500">{error}</p> }

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {
                        movies.map( (movie)=>(
                            <MovieCard  key={movie.id} movie={movie} />
                        ) )
                    }
                </div>

            </main>

            

            

            
            
        </div>
    )
}
