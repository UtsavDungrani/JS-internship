let myVideo=document.getElementsByTagName("video");
myVideo=myVideo[0];

const audioplayer = new Audio("../program/audio.mp3");

const btnPlay=document.getElementById("btnPlay");
const btnStop=document.getElementById("btnStop");
const btnPause=document.getElementById("btnPause");
const btnVolUp = document.getElementById("btnVolUp");
const btnVolDown = document.getElementById("btnVolDown");
const timeElapsed = document.getElementById("time-elapsed");

let myInterval=setInterval(postTime,1000);

function postTime(e)
{
    let time=Math.round(myVideo.currentTime);
    document.getElementById("timeOut").innerHTML="Time: "+time;
}

btnPlay.addEventListener("click", (e)=>{
    myVideo.play();
    let buttonClicked=e.target.id;
    if(buttonClicked=="btnPlay")
    {
        audioplayer.play();
    }
});

btnStop.addEventListener("click", (e)=>{
    myVideo.pause();
    myVideo.currentTime=0;

    audioplayer.pause();
    audioplayer.currentTime = 0;
});

btnPause.addEventListener("click", (e)=>{
    myVideo.pause();
    audioplayer.pause();
});

btnVolUp.addEventListener("click", (e) => {
    if (audioplayer.volume < 1) {
        audioplayer.volume = Math.min(1, audioplayer.volume + 0.1);
    }
});

btnVolDown.addEventListener("click", (e) => {
    if (audioplayer.volume > 0) {
        audioplayer.volume = Math.max(0, audioplayer.volume - 0.1);
    }
});
audioplayer.addEventListener("timeupdate", () => {
    let minutes = Math.floor(audioPlayer.currentTime / 60);
    let seconds = Math.floor(audioPlayer.currentTime % 60);
    timeElapsed.innerHTML = `${minutes}:${seconds}`;
   });