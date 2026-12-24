import Form from "react-bootstrap/Form";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import {useContext} from "react";
import SearchResults from "../Templates/SearchResults";
import {MovieContext} from "../Pages/Home";

const Search = () => {
    const {movies, setSearchTerm, hasSearched, isLoading, searchMovies} = useContext(MovieContext);

    return (
        <>
            <Form className="bg-dark text-white" onSubmit={(event) => event.preventDefault()}>
                <Container className="p-5">
                    <Form.Group className="mb-1" controlId="formBasicTerm">
                        <Form.Label>Movie title</Form.Label>
                        <Form.Control type="text" placeholder="Enter movie title"
                                      onChange={(event) => setSearchTerm(event.currentTarget.value)}/>
                    </Form.Group>

                    <Button variant="success" type="button" onClick={searchMovies}>
                        Search
                    </Button>
                </Container>
            </Form>

            <SearchResults movies={movies} hasSearched={hasSearched} isLoading={isLoading}/>
        </>
    );
}

export default Search;