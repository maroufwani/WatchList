import axios from "axios";

function Home() {
    const options = {
        method: 'GET',
        url: 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlZTc4MjgwYjhmZjY1NWJlMDc3MDMwNDJjOWViODA3OCIsIm5iZiI6MTY4NTE4OTM5OC40NzQsInN1YiI6IjY0NzFmMzE2ZGQ3MzFiMDBkZGYwNjQyMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.esHaY-VIOa9dcICIwHs0Eujhg-RXvn0fsg4bmdOHgnA'
        }
    };

    axios
        .request(options)
        .then(res => console.log(res.data))
        .catch(err => console.error(err));

    return (
        <div className="container">
            <h3 className="text-center">Welcome to WatchList</h3>
        </div>
    )
}

export default Home;