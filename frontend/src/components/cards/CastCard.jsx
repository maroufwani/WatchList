import { Link } from "react-router-dom";

export default function CastCard({ cast }) {
    if (!cast) return null;

    const castProfle = cast.profile_path 
        ? `https://image.tmdb.org/t/p/w500${cast.profile_path}` 
        : `https://ui-avatars.com/api/?name=${cast.name}`;

    const rating = cast.vote_average ? cast.vote_average.toFixed(1) : "N/A";
    const year = cast.release_date ? cast.release_date.split("-")[0] : "";

    return (
        <Link to={`/cast/${cast.id}`} className="cast-item">
            <img src={castProfle} alt={cast.name} loading="lazy" />
            <div className="cast-item-content">
                <div className="cast-item-title">{cast.name}</div>
                <div className="cast-infos">
                    <div className="cast-info">
                        <span>{cast.known_for_department}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}