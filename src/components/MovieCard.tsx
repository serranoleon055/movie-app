import { Link } from "react-router-dom";
import type { Movie } from "../types"


interface Props {
    movie: Movie;
}

export const MovieCard = ( { movie }: Props ) => {



    return (
        <Link to={`/detail/${movie.id}`} className="group">

            <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">

                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} className="w-full object-cover" alt={movie.title} ></img>

                <div className="p-3">

                    <h2 className="font-semibold text-gray-800 text-sm truncate">{movie.title}</h2>

                    <div className="flex justify-between mt-1">
                        <p className="text-xs text-gray-400">{ (movie.release_date).slice(0,4) }</p>
                        <p className="text-xs font-bold text-yellow-500">⭐ { (movie.vote_average).toFixed(1) }</p>
                    </div>

                </div>
                
            </div>           

        </Link>
    )
}
