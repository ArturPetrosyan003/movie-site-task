import type {Movie} from "@/types/movie.ts";

export const sortMovies = (movies: Movie[], max: number): Movie[] => {
    const lastSeenMovieId = sessionStorage.getItem("lastSeenMovie");
    const slicedArray = movies.slice(0, max);

    if (lastSeenMovieId) {
        const first = slicedArray.find(el => el.Id === lastSeenMovieId);
        const rest = slicedArray.filter(el => el.Id !== lastSeenMovieId)
            .sort((a, b) => new Date(b.Date).getTime() - new Date(a.Date).getTime());

        return first ? [first, ...rest] : rest;
    }

    return slicedArray.sort(
        (a, b) => new Date(b.Date).getTime() - new Date(a.Date).getTime());
}