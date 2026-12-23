import MovieCard from "./Snippets/MovieCard";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Spinner from "react-bootstrap/Spinner";

const SearchResults = ({movies, hasSearched, isLoading}) => {
    return (
        <div className="bg-dark min-vh-100 py-4">
            <Container>
                {!hasSearched ? null : isLoading ? (
                    <div className="text-center text-white py-5">
                        <Spinner animation="border" variant="success"/>
                        <p className="mt-3">Loading movies...</p>
                    </div>
                ) : movies.length === 0 ? (
                    <div className="text-center text-white py-5">
                        <h4>No movies found.</h4>
                        <p className="text-secondary">
                            Try searching for another movie.
                        </p>
                    </div>
                ) : (
                    <Row className="g-4 justify-content-center">
                        {movies.map((movie) => (
                            <Col
                                key={movie.imdbID}
                                xs={12}
                                sm={6}
                                md={4}
                                lg={3}
                                xl={3}
                            >
                                <MovieCard movie={movie}/>
                            </Col>
                        ))}
                    </Row>
                )}
            </Container>
        </div>
    );
};

export default SearchResults;
