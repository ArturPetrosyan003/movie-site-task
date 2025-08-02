import "./index.scss";

import {NavLink} from "react-router";
import Profile from "@/components/sidebar/components/profile";

import SearchIcon from "@/assets/icons/search.png";
import HomeIcon from "@/assets/icons/home.png";
import TVShowsIcon from "@/assets/icons/tv_shows.png";
import MoviesIcon from "@/assets/icons/movies.png";
import GenresIcon from "@/assets/icons/genres.png";
import WatchLaterIcon from "@/assets/icons/watch_later.png";

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <nav className="wrapper">
                <Profile/>
                <div className="options_container">
                    <figure className="menu_option">
                        <img src={SearchIcon} alt="search_icon"/>
                        <NavLink to="/search">
                            <span>Search</span>
                        </NavLink>
                    </figure>
                    <figure className="menu_option">
                        <img src={HomeIcon} alt="home_icon"/>
                        <NavLink to="/">
                            <span>Home</span>
                        </NavLink>
                    </figure>
                    <figure className="menu_option">
                        <img src={TVShowsIcon} alt="tv_shows_icon"/>
                        <NavLink to="/shows">
                            <span>TV Shows</span>
                        </NavLink>
                    </figure>
                    <figure className="menu_option">
                        <img src={MoviesIcon} alt="movies_icon"/>
                        <NavLink to="/movies">
                            <span>Movies</span>
                        </NavLink>
                    </figure>
                    <figure className="menu_option">
                        <img src={GenresIcon} alt="genres_icon"/>
                        <NavLink to="/genres">
                            <span>Genres</span>
                        </NavLink>
                    </figure>
                    <figure className="menu_option">
                        <img src={WatchLaterIcon} alt="watch_later_icon"/>
                        <NavLink to="/later">
                            <span>Watch Later</span>
                        </NavLink>
                    </figure>
                </div>

                <div className="other_controls">
                    <a href="">Language</a>
                    <a href="">Get Help</a>
                    <a href="">Exit</a>
                </div>
            </nav>
        </aside>
    )
}
export default Sidebar
