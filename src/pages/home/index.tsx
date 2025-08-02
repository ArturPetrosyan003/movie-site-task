import "./index.scss";

import type {Movie} from "@/types/movie.ts";
import {useCallback, useEffect, useState} from "react";

import Button from "@/components/ui/button";
import {durationFormatter} from "@/helpers/transformDuration.ts";
import {sortMovies} from "@/helpers/sortMovies.ts";
import TrendingList from "@/pages/home/components/trendingList.tsx";

import PlayIcon from "@/assets/icons/play.png";
import movieList from "@/data.json";

const trendingMovies: Movie[] = sortMovies(movieList.TendingNow, 50);

const Home = () => {
    const [featured, setFeatured] = useState<Movie>(movieList.Featured);
    const [showVideo, setShowVideo] = useState<boolean>(false);

    useEffect(() => {
        setShowVideo(false);

        const id = setTimeout(() => {
            setShowVideo(true);
        }, 2000);

        return () => clearTimeout(id);
    }, [featured]);

    const handleMovieClick = useCallback((movie: Movie) => {
        sessionStorage.setItem("lastSeenMovie", movie.Id);
        setFeatured(movie);
    }, []);

    return (
        <div className="home_container">
            {showVideo ?
                <video className="cover_video" autoPlay muted>
                    <source src={featured.VideoUrl} type="video/mp4"/>
                </video>
                : <img className="cover_image" src={`/images/${featured.CoverImage}`} alt="cover_image"/>
            }
            <section className="featured">
                <span className="genre">{featured.Category}</span>
                <img className="title" src={`/images/${featured.TitleImage}`} alt="title_image"/>

                <div className="info_container">
                    <span>{featured.ReleaseYear}</span>
                    <span>{featured.MpaRating}</span>
                    <span>{durationFormatter(featured.Duration)}</span>
                </div>

                <p className="description">{featured.Description}</p>

                <div className="buttons_container">
                    <Button>
                        <img src={PlayIcon} alt="play_icon"/>
                        <span>Play</span>
                    </Button>

                    <Button>
                        More Info
                    </Button>
                </div>
            </section>

            <section className="trending_section">
                <span className="label">Trending Now</span>
                <TrendingList movies={trendingMovies} onClick={handleMovieClick}/>
            </section>
        </div>
    )
}
export default Home
