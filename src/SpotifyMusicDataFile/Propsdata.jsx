import React, { useRef, useState } from "react";

import song1 from "../SpotifyMusicDataFile/SpotifyMuisc/Vachindamma_Vachindamma_-_Sid_Sriram.mp3";
import song2 from "../SpotifyMusicDataFile/SpotifyMuisc/Kadhal-Solvadhu.mp3";
import song3 from "../SpotifyMusicDataFile/SpotifyMuisc/Kalyaana Thaen Nilaa.mp3";
import song4 from "../SpotifyMusicDataFile/SpotifyMuisc/Manasukkulle-Dhagam 2.mp3";
import song5 from "../SpotifyMusicDataFile/SpotifyMuisc/Pallankuzhiyin.mp3";
import song6 from "../SpotifyMusicDataFile/SpotifyMuisc/Pallankuzhiyin.mp3";
import song7 from "../SpotifyMusicDataFile/SpotifyMuisc/Sollathan-Ninaikiren-F.mp3";
import song8 from "../SpotifyMusicDataFile/SpotifyMuisc/Thadakku-Thadakku 1.mp3";

import image1 from "../SpotifyMusicDataFile/MusicesImages/MY Profile.png";
import image2 from "../SpotifyMusicDataFile/MusicesImages/2.jpg";
import image3 from "../SpotifyMusicDataFile/MusicesImages/3.jpg";
import image4 from "../SpotifyMusicDataFile/MusicesImages/4.jpg";
import image5 from "../SpotifyMusicDataFile/MusicesImages/5.jpg";
import image6 from "../SpotifyMusicDataFile/MusicesImages/6.jpg";
import image7 from "../SpotifyMusicDataFile/MusicesImages/7.webp";
import image8 from "../SpotifyMusicDataFile/MusicesImages/8.webp";

import sidebar from "../SpotifyMusicDataFile/SpotifyLogo/ChatGPT Image May 14, 2026, 04_00_34 AM.png";
import profile from "../SpotifyMusicDataFile/SpotifyLogo/WhatsApp Image 2026-05-08 at 19.57.50 (1).jpeg";

function Propsdata() {


  const [musicdata, setmusicdata] = useState([
    {
      images: image1,
      songs: song1,
      namee: "Vachindamma Vachindamma",
    },

    {
      images: image2,
      songs: song2,
      namee: "Kadhal-Solvadhu",
    },

    {
      images: image3,
      songs: song3,
      namee: "Kalyaana Thaen Nilaa",
    },

    {
      images: image4,
      songs: song4,
      namee: "Manasukkulle-Dhagam",
    },

    {
      images: image5,
      songs: song5,
      namee: "Pallankuzhiyin",
    },

    {
      images: image6,
      songs: song6,
      namee: "Pavazha Malli",
    },

    {
      images: image7,
      songs: song7,
      namee: "Sollathan Ninaikiren",
    },

    {
      images: image8,
      songs: song8,
      namee: "Thadakku Thadakku",
    },
  ]);

  const audioref = useRef(null);

  const [currentIndex, setcurrentIndex] = useState(0);

  const [changename, setchangename] = useState("");

  const [changeimage, setchangeimage] = useState(null);

  const [isplaying, setisplaying] = useState(false);

  const [currentTime, setcurrentTime] = useState(0);

  const [duration, setduration] = useState(0);

  const [showpopup, setshowpopup] = useState(false);

  const [songname, setsongname] = useState("");

  const [songimage, setsongimage] = useState(null);

  const [songfile, setsongfile] = useState(null);

  const formatTime = (time) => {
    if (!time || isNaN(time)) {
      return "0:00";
    }

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const playedsong = (song, names, image, index) => {
    if (!audioref.current) return;

    audioref.current.src = song;

    audioref.current.load();

    audioref.current
      .play()
      .then(() => {
        setisplaying(true);
      })
      .catch((error) => {
        console.log("Audio play error:", error);
      });

    setchangename(names);

    setchangeimage(image);

    setcurrentIndex(index);

    setcurrentTime(0);
  };

  const stopsong = () => {
    if (!audioref.current) return;

    if (isplaying) {
      audioref.current.pause();

      setisplaying(false);
    } else {
      audioref.current
        .play()
        .then(() => {
          setisplaying(true);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  const nextSong = () => {
    if (musicdata.length === 0) return;

    let nextIndex = currentIndex + 1;

    if (nextIndex >= musicdata.length) {
      nextIndex = 0;
    }

    const next = musicdata[nextIndex];

    playedsong(next.songs, next.namee, next.images, nextIndex);
  };

  const previousSong = () => {
    if (musicdata.length === 0) return;

    let previousIndex = currentIndex - 1;

    if (previousIndex < 0) {
      previousIndex = musicdata.length - 1;
    }

    const previous = musicdata[previousIndex];

    playedsong(previous.songs, previous.namee, previous.images, previousIndex);
  };

  const handleTimeUpdate = () => {
    if (!audioref.current) return;

    setcurrentTime(audioref.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!audioref.current) return;

    setduration(audioref.current.duration);
  };

  const handleSeek = (e) => {
    const newTime = Number(e.target.value);

    if (!audioref.current) return;

    audioref.current.currentTime = newTime;

    setcurrentTime(newTime);
  };

  const handleSongEnd = () => {
    nextSong();
  };

  const addnewsongs = () => {
    if (!songname || !songfile || !songimage) {
      alert("Fill all the fields");
      return;
    }

    const newsongs = {
      namee: songname,

      songs: URL.createObjectURL(songfile),

      images: URL.createObjectURL(songimage),
    };

    setmusicdata((prev) => [...prev, newsongs]);

    setsongname("");

    setsongfile(null);

    setsongimage(null);

    setshowpopup(false);
  };

  return (
    <div>
      <div className="app-section">
        <div className="sidebar">
          <div className="logo-icon">
            <i className="fa-brands fa-spotify spotify-icon"></i>

            <h1>Navin Spotify</h1>
          </div>

          <div className="menu">
            <div className="menu-item">
              <span className="material-icons">home</span>

              <span className="menu-name">Home</span>
            </div>

            <div className="menu-item">
              <span className="material-icons">search</span>

              <span className="menu-name">Search</span>
            </div>

            <div className="menu-item">
              <span className="material-icons">favorite</span>

              <span className="menu-name">Favorite</span>
            </div>

            <div className="menu-item">
              <span className="material-icons">library_music</span>

              <span className="menu-name">Library</span>
            </div>
          </div>

          <div className="main-conent">
            <h1>Play List</h1>

            <div className="music-director">
              <p>A.R. Rahman</p>

              <p>Harris Jayaraj</p>

              <p>Yuvan Shankar</p>

              <p>G.V. Prakash</p>

              <p>Ilaiyaraaja</p>
            </div>
          </div>

          <div className="sub-song-plyer">
            {changeimage && <img src={changeimage} alt={changename} />}
          </div>

          <p className="song-names">
            {changename ? changename : "Welcome Back Navin"}
          </p>
        </div>

        <div className="addsongbutton">
          <button onClick={() => setshowpopup(true)}>ADD SONG</button>
        </div>

        <div className="search">
          <input type="text" placeholder="Search songs..." />
        </div>

        <div className="profile">
          <img src={profile} alt="profile" />
        </div>

        <div className="imagecontainerbar">
          <img src={sidebar} alt="premium" />

          <h1>Go Premium</h1>

          <p>Unlock ad-free music offline listening and unlimited skips</p>

          <button>Explore Premium</button>
        </div>

        <div className="imagecontainer">
          {musicdata.map((item, index) => (
            <div className="image-map-method" key={index}>
              <img
                src={item.images}
                alt={item.namee}
                onClick={() =>
                  playedsong(item.songs, item.namee, item.images, index)
                }
              />

              <p>{item.namee}</p>

              <span
                onClick={() =>
                  playedsong(item.songs, item.namee, item.images, index)
                }
                className="material-icons"
              >
                play_circle
              </span>
            </div>
          ))}
        </div>

        <audio
          ref={audioref}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleSongEnd}
        />

        <div className="playersimbol">
          <i
            onClick={previousSong}
            className="fa-solid fa-backward-step control-icon"
            title="Previous"
          ></i>

          <i
            onClick={stopsong}
            className={
              isplaying
                ? "fa-solid fa-circle-pause play-icon"
                : "fa-solid fa-circle-play play-icon"
            }
            title={isplaying ? "Pause" : "Play"}
          ></i>

          <i
            onClick={nextSong}
            className="fa-solid fa-forward-step control-icon"
            title="Next"
          ></i>

          <span className="audio-time">{formatTime(currentTime)}</span>

          <input
            type="range"
            className="song-range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
          />

          <span className="audio-time">{formatTime(duration)}</span>
        </div>
      </div>

      {showpopup && (
        <div className="popup-container">
          <div className="popup-box">
            <h1>Add New Song</h1>

            <input
              type="text"
              placeholder="Song Name"
              value={songname}
              onChange={(e) => setsongname(e.target.value)}
            />

            <input
              type="file"
              accept="audio/*"
              onChange={(e) => setsongfile(e.target.files[0])}
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setsongimage(e.target.files[0])}
            />

            <div className="popup-buttons">
              <button onClick={addnewsongs}>Add song</button>

              <button onClick={() => setshowpopup(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Propsdata;
