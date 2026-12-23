
const MovieCard = ({ movie }) => {
    return (
        <div className="h-100 p-2 text-white">
            {movie.Error ? (
                <div className="bg-secondary rounded-3 p-4 text-center h-100 d-flex align-items-center justify-content-center">
                    <p className="mb-0">Movie not found.</p>
                </div>
            ) : (
                <div className="card bg-black text-white border-0 rounded-3 overflow-hidden h-100 shadow">
                    <img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="card-img-top w-100"
                        style={{
                            height: "350px",
                            objectFit: "cover"
                        }}
                    />

                    <div className="card-body d-flex flex-column">
                        <h5 className="card-title fw-bold mb-3">
                            {movie.Title}
                        </h5>

                        <p className="card-text text-white-50 small">
                            {movie.Plot}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MovieCard;
