import Navbar from "../Components/Navbar";
import Banner from "../Components/Banner";
import Row from "../Components/Row";
import Footer from "../Components/Footer";
import jumpstreet from "../assets/jumpstreet.jpg";
import guys from "../assets/guys.jpg";
import millers from "../assets/millers.jpg";
import fightclub from "../assets/fightclub.jpg";
import it from "../assets/it.jpg";
import annabelle from "../assets/annabelle.jpg";
import insidious from "../assets/insidious.jpg";
import nun from "../assets/nun.jpg";
import smile from "../assets/smile.jpg";
import blackadam from "../assets/blackadam.jpg";
function Home() {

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
    ];


    const comedyMovies = [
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

        {
            title: "We're the Millers",
            image: millers,
            trailer: "0Vsy5KzsieQ",
        },

    ];

    const horrorMovies = [
        {
            title: "The Conjuring",
            image: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
            trailer: "k10ETZ41q5o",
        },
        {
            title: "IT",
            image: it,
            trailer: "xKJmEC5ieOk",
        },
        {
            title: "A Quiet Place",
            image: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
            trailer: "WR7cc5t7tv8",
        },
        {
            title: "Annabelle",
            image: annabelle,
            trailer: "paFgQNPGlsg",
        },
        {
            title: "Insidious",
            image: insidious,
            trailer: "zuZnRUcoWos",
        },
        {
            title: "The Nun",
            image: nun,
            trailer: "QF-oyCwaArU",
        },
        {
            title: "Smile",
            image: smile,
            trailer: "BcDK7lkzzsU",
        },
    ];

    const topRated = [
        {
            title: "The Shawshank Redemption",
            image: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
            trailer: "6hB3S9bIaco",
        },
        {
            title: "The Godfather",
            image: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
            trailer: "UaVTIH8mujA",
        },
        {
            title: "The Dark Knight",
            image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
            trailer: "EXeTwQWrcwY",
        },
        {
            title: "Pulp Fiction",
            image: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
            trailer: "s7EdQ4FqbhY",
        },
        {
            title: "Forrest Gump",
            image: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
            trailer: "bLvqoHBptjg",
        },
        {
            title: "Gladiator",
            image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
            trailer: "owK1qxDselE",
        },
        {
            title: "The Lord of the Rings: The Return of the King",
            image: "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg",
            trailer: "r5X-hFf6Bwo",
        },
    ];

    const actionMovies = [
        {
            title: "John Wick",
            image: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
            trailer: "C0BMx-qxsP4",
        },
        {
            title: "Mad Max Fury Road",
            image: "https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg",
            trailer: "hEJnMQG9ev8",
        },
        {
            title: "Mission Impossible Fallout",
            image: "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg",
            trailer: "wb49-oV0F78",
        },
        {
            title: "Avengers Endgame",
            image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
            trailer: "TcMBFSGVi1c",
        },
        {
            title: "Top Gun Maverick",
            image: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
            trailer: "giXco2jaZ_4",
        },
        {
            title: "The Batman",
            image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
            trailer: "mqqft2x_Aa4",
        },
        {
            title: "Black Adam",
            image: blackadam,
            trailer: "N73oTiIIJe0",
        },
    ];

    return (
        <>
            <Navbar />

            <Banner />

            <Row title="Trending Now" movies={trending} />

            <Row title="Action Movies" movies={actionMovies} />

            <Row title="Top Rated" movies={topRated} />

            <Row title="Comedy Movies" movies={comedyMovies} />

            <Row title="Horror Movies" movies={horrorMovies} />

            <Footer />
        </>
    );
}

export default Home;