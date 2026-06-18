const songs = [
  {
    title: "Song One",
    artist: "i_wanna_be_yours",
    src: "./assets/i_wanna_be_yours.mp3"
  },
  {
    title: "Song Two",
    artist: "let_me_love-you",
    src: "./assets/let_me_love-you.mp3"
  },
  {
    title: "Song Three",
    artist: "perfect_ed_sheeran",
    src: "./assets/perfect_ed_sheeran.mp3"
  },
  {
    title: "Song Four",
    artist: "shape_of_you",
    src: "./assets/shape_of_you.mp3"
  }
];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const durationEl = document.getElementById("duration");
const currentTimeEl = document.getElementById("current-time");
const volumeControl = document.getElementById("volume");
const playlist = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;

// Load Song
function loadSong(song){
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
}

loadSong(songs[songIndex]);

// Play Song
function playSong(){
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸";
}

// Pause Song
function pauseSong(){
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
}

// Toggle Play
playBtn.addEventListener("click", () => {
    if(isPlaying){
        pauseSong();
    } else {
        playSong();
    }
});

// Next Song
function nextSong(){
    songIndex++;
    if(songIndex > songs.length - 1){
        songIndex = 0;
    }
    loadSong(songs[songIndex]);
    playSong();
}

// Previous Song
function prevSong(){
    songIndex--;
    if(songIndex < 0){
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Progress Bar
audio.addEventListener("timeupdate", (e)=>{
    const {duration, currentTime} = e.srcElement;

    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    let durationMin = Math.floor(duration / 60);
    let durationSec = Math.floor(duration % 60);

    if(durationSec < 10){
        durationSec = `0${durationSec}`;
    }

    if(duration){
        durationEl.textContent =
            `${durationMin}:${durationSec}`;
    }

    let currentMin = Math.floor(currentTime / 60);
    let currentSec = Math.floor(currentTime % 60);

    if(currentSec < 10){
        currentSec = `0${currentSec}`;
    }

    currentTimeEl.textContent =
        `${currentMin}:${currentSec}`;
});

// Seek Song
progressContainer.addEventListener("click", (e)=>{
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    audio.currentTime =
        (clickX / width) * duration;
});

// Volume Control
volumeControl.addEventListener("input", ()=>{
    audio.volume = volumeControl.value;
});

// Autoplay Next Song
audio.addEventListener("ended", nextSong);

// Playlist
songs.forEach((song,index)=>{
    const li = document.createElement("li");

    li.textContent =
    `${song.title} - ${song.artist}`;

    li.addEventListener("click", ()=>{
        songIndex = index;
        loadSong(songs[songIndex]);
        playSong();
    });

    playlist.appendChild(li);
});