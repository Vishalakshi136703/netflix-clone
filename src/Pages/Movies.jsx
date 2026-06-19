import Navbar from "../Components/Navbar";
import Row from "../Components/Row";
import jumpstreet from "../assets/jumpstreet.jpg";
import guys from "../assets/guys.jpg";

function Movies() {

    const actionMovies = [
        {
            title: "John Wick",
            image: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
            trailer: "C0BMx-qxsP4",
        },
        {
            title: "The Batman",
            image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
            trailer: "mqqft2x_Aa4",
        },
        {
            title: "Mad Max Fury Road",
            image: "https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg",
            trailer: "hEJnMQG9ev8",
        },
        {
            title: "Top Gun Maverick",
            image: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
            trailer: "giXco2jaZ_4",
        },
        {
            title: "Extraction",
            image: "https://image.tmdb.org/t/p/w500/wlfDxbGEsW58vGhFljKkcR5IxDj.jpg",
            trailer: "L6P3nI6VnlY",
        },
        {
            title: "Nobody",
            image: "https://image.tmdb.org/t/p/w500/oBgWY00bEFeZ9N25wWVyuQddbAo.jpg",
            trailer: "wZti8QKBWPo",
        },
        {
            title: "Mission Impossible Fallout",
            image: "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg",
            trailer: "wb49-oV0F78",
        },
        {
            title: "The Equalizer",
            image: "https://image.tmdb.org/t/p/w500/9u4yW7yPA0BQ2pv9XwiNzItwvp8.jpg",
            trailer: "VjctHUEmutw",
        },
    ];

    const topRated = [
        {
            title: "Interstellar",
            image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
            trailer: "zSWdZVtXT7E",
        },
        {
            title: "Joker",
            image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
            trailer: "zAGVQLHvwOY",
        },
        {
            title: "The Dark Knight",
            image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
            trailer: "EXeTwQWrcwY",
        },
        {
            title: "Avengers Endgame",
            image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
            trailer: "TcMBFSGVi1c",
        },
        {
            title: "Inception",
            image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
            trailer: "YoHD9XEInc0",
        },
        {
            title: "Oppenheimer",
            image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
            trailer: "uYPbbksJxIg",
        },
        {
            title: "Fight Club",
            image: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
            trailer: "qtRKdVHc-cE",
        },
        {
            title: "The Shawshank Redemption",
            image: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
            trailer: "NmzuHjWmXOc",
        },
    ];

    const comedyMovies = [
        {
            title: "Free Guy",
            image: "https://image.tmdb.org/t/p/w500/xmbU4JTUm8rsdtn7Y3Fcm30GpeT.jpg",
            trailer: "X2m-08cOAbc",
        },
        {
            title: "Red Notice",
            image: "https://image.tmdb.org/t/p/w500/lAXONuqg41NwUMuzMiFvicDET9Y.jpg",
            trailer: "Pj0wz7zu3Ms",
        },
        {
            title: "The Hangover",
            image: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
            trailer: "tcdUhdOlz9M",
        },
        {
            title: "Deadpool",
            image: "https://image.tmdb.org/t/p/w500/zq8Cl3PNIDGU3iWNRoc5nEZ6pCe.jpg",
            trailer: "ONHBaC-pfsk",
        },
        {
            title: "Free Guy",
            image: "https://image.tmdb.org/t/p/w500/xmbU4JTUm8rsdtn7Y3Fcm30GpeT.jpg",
            trailer: "X2m-08cOAbc",
        },
        {
            title: "Superbad",
            image: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
            trailer: "4eaZ_48ZYog",
        },
        {
            title: "21 Jump Street",
            image: jumpstreet,
            trailer: "RLoKtb4c4W0",
        },
        {
            title: "The Other Guys",
            image: guys,
            trailer: "D6WOoUG1eNo",
        },
    ];

    const trending = [
        {
            title: "Interstellar",
            image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
            trailer: "zSWdZVtXT7E",
        },
        {
            title: "Joker",
            image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
            trailer: "zAGVQLHvwOY",
        },
        {
            title: "The Avengers",
            image: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
            trailer: "eOrNdBpGMv8",
        },
        {
            title: "Spider-Man No Way Home",
            image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
            trailer: "JfVOs4VSpmA",
        },
        {
            title: "Doctor Strange",
            image: "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg",
            trailer: "HSzx-zryEgM",
        },
        {
            title: "Guardians of the Galaxy",
            image: "https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",
            trailer: "dW1BIid8Osg",
        },
        {
            title: "Avatar The Way of Water",
            image: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
            trailer: "d9MyW72ELq0",
        },
        {
            title: "Dune",
            image: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
            trailer: "n9xhJrPXop4",
        },
    ];

    return (
        <>
            <Navbar />

            <div style={{ paddingTop: "90px" }}>
                <Row
                    title="Action Movies"
                    movies={actionMovies}
                />

                <Row
                    title="Top Rated Movies"
                    movies={topRated}
                />

                <Row
                    title="Comedy Movies"
                    movies={comedyMovies}
                />

                <Row
                    title="Trending Movies"
                    movies={trending}
                />
            </div>
        </>
    );
}

export default Movies;