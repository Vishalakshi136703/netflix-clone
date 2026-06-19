import { useRef, useState } from "react";
import YouTube from "react-youtube";
import "./Banner.css";

function Banner() {

    const playerRef = useRef(null);
    const [muted, setMuted] = useState(true);


    const opts = {
        width: "100%",
        height: "400",
        playerVars: {
            autoplay: 1,
            controls: 0,
            loop: 1,
            playlist: "b9EkMc79ZSU",
            mute: 1,
        },
    };


    const handleReady = (event) => {
        playerRef.current = event.target;
        event.target.mute();
    };


    const toggleSound = () => {

        if (muted) {
            playerRef.current.unMute();
            setMuted(false);
        }
        else {
            playerRef.current.mute();
            setMuted(true);
        }

    };


    return (

        <div className="banner">


            <YouTube
                videoId="b9EkMc79ZSU"
                opts={opts}
                onReady={handleReady}
                className="youtube-video"
            />


            <div className="overlay"></div>



            <div className="banner-content">

                <h1>
                    Stranger Things
                </h1>


                <p>
                    When a young boy disappears, a small town uncovers
                    a mystery involving secret experiments.
                </p>


            </div>



            <button
                className="sound-btn"
                onClick={toggleSound}
            >

                {muted ? "🔇" : "🔊"}

            </button>

        </div>

    );
}


export default Banner;