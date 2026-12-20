import axios from "axios";
import {useState} from "react";

const SearchBar = () => {
    const [movieTitle, setMovieTitle] = useState("");

    function searchMovieByTitle() {
        if (movieTitle.trim() === "") {
            return;
        }

        const normalizedMovieTitle = movieTitle.trim().toLowerCase();

        axios.get(process.env.REACT_APP_OMDB_API_URL, {
            params: {
                t: normalizedMovieTitle,
                apikey: process.env.REACT_APP_OMDB_API_KEY
            }
        })
            .then(response => console.log(response))
            .catch(error => console.log(error));
    }

    return (
        <form>
            <input type="text" value={movieTitle} placeholder="Search movies..."
                   onInput={(event) => setMovieTitle(event.currentTarget.value)}/>
            <button type="button" onClick={searchMovieByTitle}>Search movie</button>
        </form>
    );
}

export default SearchBar;