import "./index.scss";

import {memo} from "react";
import type {Movie} from "@/types/movie.ts";

interface Props {
    movies: Movie[],
    onClick: (movie: Movie) => void
}

const TrendingList = memo(({movies, onClick}: Props) => {
    return (
        <div className="list">
            {
                movies.map((movie) => (
                    <img
                        key={movie.Id}
                        src={`/images/${movie.CoverImage}`}
                        alt="cover_image"
                        onClick={() => onClick(movie)}
                    />
                ))
            }
        </div>
    )
})

export default TrendingList
