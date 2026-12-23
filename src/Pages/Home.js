import Navigation from "../Templates/Snippets/Navigation";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "../Templates/Snippets/Footer";
import Search from "../Components/Search";
import {createContext, useState} from "react";
import axios from "axios";

export const MovieContext = createContext({});

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const [hasSearched, setHasSearched] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    function searchMovies() {
        const normalizedSearchTerm = searchTerm.trim();

        if (normalizedSearchTerm === "") {
            return;
        }

        setHasSearched(true);
        setIsLoading(true);

        axios.get(process.env.REACT_APP_OMDB_API_URL, {
            params: {
                s: normalizedSearchTerm,
                apikey: process.env.REACT_APP_OMDB_API_KEY
            }
        })
            .then(response => {
                if (response.data.Response === "True") {
                    setMovies(response.data.Search);
                } else {
                    setMovies([]);
                }
            })
            .catch(error => {
                console.log(error);
                setMovies([]);
            }).finally(() => {
            setIsLoading(false);
        });
    }

    return (
        <>
            <MovieContext.Provider value={{movies, setSearchTerm, hasSearched, isLoading, searchMovies}}>
                <Navigation/>
                <Search/>
            </MovieContext.Provider>

            <Footer/>
        </>
    );
}

export default Home;