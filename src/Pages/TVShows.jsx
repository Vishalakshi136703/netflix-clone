import Navbar from "../Components/Navbar";
import Row from "../Components/Row";
import kingdom from "../assets/kingdom.jpg";
import vincenzo from "../assets/vincenzo.jpg";
import tears from "../assets/tears.jpg";
import proposal from "../assets/proposal.jpg";
import jack from "../assets/jack.jpg";
import punisher from "../assets/punisher.jpg";
import reacher from "../assets/reacher.jpg";

function TVShows() {

    const popularShows = [
        {
            title: "Stranger Things",
            image: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
            trailer: "b9EkMc79ZSU",
        },
        {
            title: "Wednesday",
            image: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
            trailer: "Di310WS8zLk",
        },
        {
            title: "Squid Game",
            image: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
            trailer: "oqxAJKy0ii4",
        },
        {
            title: "Money Heist",
            image: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
            trailer: "_InqQJRqGW4",
        },
        {
            title: "Breaking Bad",
            image: "https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
            trailer: "HhesaQXLuRY",
        },
        {
            title: "Peaky Blinders",
            image: "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg",
            trailer: "oVzVdvGIC7U",
        },
        {
            title: "The Last of Us",
            image: "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
            trailer: "uLtkt8BonwM",
        },
    ];

    const netflixOriginals = [
        {
            title: "Dark",
            image: "https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
            trailer: "rrwycJ08PSA",
        },
        {
            title: "The Witcher",
            image: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
            trailer: "ndl1W4ltcmg",
        },
        {
            title: "Ozark",
            image: "https://image.tmdb.org/t/p/w500/m73bD8VjibSKuTWg597GQVyVhSb.jpg",
            trailer: "5hAXVqrljbs",
        },
        {
            title: "Lucifer",
            image: "https://image.tmdb.org/t/p/w500/ekZobS8isE6mA53RAiGDG93hBxL.jpg",
            trailer: "X4bF_quwNtw",
        },
        {
            title: "Narcos",
            image: "https://image.tmdb.org/t/p/w500/rTmal9fDbwh5F0waol2hq35U4ah.jpg",
            trailer: "xl8zdCY-abw",
        },
        {
            title: "The Umbrella Academy",
            image: "https://image.tmdb.org/t/p/w500/scZlQQYnDVlnpxFTxaIv2g0BWnL.jpg",
            trailer: "0DAmWHxeoKw",
        },
        {
            title: "Sex Education",
            image: "https://image.tmdb.org/t/p/w500/8j12tohv1NBZNmpU93f47sAKBbw.jpg",
            trailer: "Hd2ldTR-WpI",
        },
    ];

    const actionShows = [
        {
            title: "The Boys",
            image: "https://image.tmdb.org/t/p/w500/2zmTngn1tYC1AvfnrFLhxeD82hz.jpg",
            trailer: "M1bhOaLV4FU",
        },

        {
            title: "Vikings",
            image: "https://image.tmdb.org/t/p/w500/bQLrHIRNEkE3PdIWQrZHynQZazu.jpg",
            trailer: "9GgxinPwAGc",
        },
        {
            title: "Arrow",
            image: "https://image.tmdb.org/t/p/w500/gKG5QGz5Ngf8fgWpBsWtlg5L2SF.jpg",
            trailer: "XQS7JkQmlx8",
        },
        {
            title: "Jack Ryan",
            image: jack,
            trailer: "1KsyZF590NM",
        },
        {
            title: "Punisher",
            image: punisher,
            trailer: "s4QV6OZdmWY",
        },
        {
            title: "Daredevil",
            image: "https://image.tmdb.org/t/p/w500/QWbPaDxiB6LW2LjASknzYBvjMj.jpg",
            trailer: "jAy6NJ_D5vU",
        },
        {
            title: "Reacher",
            image: reacher,
            trailer: "GSycMV-_Csw",
        },
    ];

    const kDramaShows = [
        {
            title: "Squid Game",
            image: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
            trailer: "oqxAJKy0ii4",
        },
        {
            title: "All of Us Are Dead",
            image: "https://image.tmdb.org/t/p/w500/z8CExJekGrEThbpMXAmCFvvgoJR.jpg",
            trailer: "IN5TD4VRcSM",
        },
        {
            title: "Kingdom",
            image: kingdom,
            trailer: "4l-yByZpaaM",
        },
        {
            title: "Alice in Borderland",
            image: "https://image.tmdb.org/t/p/w500/20mOwAAPwZ1vLQkw0fvuQHiG7bO.jpg",
            trailer: "49_44FFKZ1M",
        },
        {
            title: "Vincenzo",
            image: vincenzo,
            trailer: "S12-4mXCNj4",
        },

        {
            title: "Business Proposal",
            image: proposal,
            trailer: "mh4R-WXRhQo",
        },
        {
            title: "Queen of Tears",
            image: tears,
            trailer: "qgN3YCu8NmU",
        },
    ];


    return (
        <>
            <Navbar />
            <div style={{ paddingTop: "90px" }}>
                <Row title="Popular TV Shows" movies={popularShows} />
                <Row title="Netflix Originals" movies={netflixOriginals} />
                <Row title="Action Series" movies={actionShows} />
                <Row title="K-Drama Series" movies={kDramaShows} />
            </div>
        </>
    );
}

export default TVShows;