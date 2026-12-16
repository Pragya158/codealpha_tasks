let songName = document.querySelector("#song-name");
let songSinger = document.querySelector("#song-singer");
let songImage = document.querySelector(".song-img");
let playPauseImg = document.querySelector("#play-pause");
let volumeRange = document.querySelector("#volume-range");
let songRange = document.querySelector("#song-duration");
let volSvg = document.querySelector("#vol-svg");
let musicAnim = document.querySelector("#musicanim");
let playlistImg = document.querySelector("#playlist-img");
let playlist = document.querySelector(".playlist");
let playlistSong = document.querySelectorAll(".playlist-song");
let currentTimeEl = document.querySelector("#current-time");
let totalDurationEl = document.querySelector("#total-duration");

let index = 0;
let playingSong = false;
let track = document.createElement("audio");
track.preload= "auto";
let timer;

let songs = [
    {
        name: "Velvet Snow",
        path: "songs/song1.mp3",
        image: "images/img1.jpg",
        singer: "Aether"
    },
    {
        name: "Noel",
        path: "songs/song2.mp3",
        image: "images/img2.jpg",
        singer: "Echo"
    },
    {
        name: "Starlight",
        path: "songs/song3.mp3",
        image: "images/img3.jpg",
        singer: "Bell Chimes"
    },
    {
        name: "Snowfall",
        path: "songs/song4.mp3",
        image: "images/img4.jpg",
        singer: "Chill Soul"
    }
];

function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    let mins = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    if (mins < 10) mins = "0" + mins;
    if (secs < 10) secs = "0" + secs;
    return `${mins}:${secs}`;
}

function updateProgressBar() {
    let percentage = 0;
    if (!isNaN(track.duration) && track.duration > 0) {
        percentage = (track.currentTime / track.duration) * 100;
        totalDurationEl.innerHTML = formatTime(track.duration);
    } else {
        totalDurationEl.innerHTML = "00:00";
    }
    currentTimeEl.innerHTML = formatTime(track.currentTime);
    songRange.style.background = `linear-gradient(to right, #ffffff ${percentage}%, rgba(46, 13, 41, 0.55) ${percentage}%)`;
}

function loadTrack(idx) {
    clearInterval(timer);
    songRange.value = 0;
    updateProgressBar();
    
    track.src = songs[idx].path;
    songName.innerHTML = songs[idx].name;
    songSinger.innerHTML = songs[idx].singer;
    songImage.style.backgroundImage = `url("${songs[idx].image}")`;

    volume();
    track.load();

    timer = setInterval(() => {
        if (!isNaN(track.duration)) {
            songRange.max = track.duration;
            songRange.value = track.currentTime;
            updateProgressBar();
        }
    }, 300);
}

loadTrack(index);

function playPause() {
    if (playingSong == false) {
        playSong();
    } else {
        pauseSong();
    }
}

function playSong() {
    track.play();
    playingSong = true;
    playPauseImg.src = "icons/pause.svg";
    musicAnim.style.display = "block";
}

function pauseSong() {
    track.pause();
    playingSong = false;
    playPauseImg.src = "icons/play.svg";
    musicAnim.style.display = "none";
}

function nextSong() {
    if (index < songs.length - 1) {
        index++;
    } else {
        index = 0;
    }
    loadTrack(index);
    playSong();
}

function previousSong() {
    if (index > 0) {
        index--;
    } else {
        index = songs.length - 1;
    }
    loadTrack(index);
    playSong();
}

function volume() {
    track.volume = volumeRange.value / 100;
    let volPercent = volumeRange.value;
    volumeRange.style.background = `linear-gradient(to right, #ffffff ${volPercent}%, rgba(46, 13, 41, 0.55) ${volPercent}%)`;

    if (volumeRange.value == 0) {
        volSvg.src = "icons/mute.svg";
    } else {
        volSvg.src = "icons/volume.svg";
    }
}

function duration() {
    track.currentTime = songRange.value;
    updateProgressBar();
}

track.addEventListener("ended", nextSong);

playlistImg.addEventListener("click", () => {
    playlist.classList.toggle("playlist-active");
    if (playlist.classList.contains("playlist-active")) {
        playlistImg.src = "icons/cross.svg";
    } else {
        playlistImg.src = "icons/playlist.svg";
    }
});

playlistSong.forEach((song, idx) => {
    song.addEventListener("click", () => {
        index = idx;
        loadTrack(index);
        playSong();
        playlist.classList.remove("playlist-active");
        playlistImg.src = "icons/playlist.svg";
    });
});
