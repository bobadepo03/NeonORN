const API_KEY = "AIzaSyC507JjPNAqCt4R3m068i_YuivTXVMFLlw";

const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");
const videoPlayer = document.getElementById("videoPlayer");
const playlist = document.getElementById("playlist");

let queue = [];

function interpret(input){
input = input.toLowerCase();
if(input.includes("sad")) return "sad music";
if(input.includes("focus")) return "lofi";
if(input.includes("gym")) return "gym music";
return input;
}

document.getElementById("searchBtn").onclick = search;

async function search(){
const q = interpret(searchInput.value);

const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${q}&key=${API_KEY}&maxResults=10`;

const res = await fetch(url);
const data = await res.json();

results.innerHTML="";

data.items.forEach(v=>{
const div = document.createElement("div");
div.className="card";
div.innerText=v.snippet.title;

div.onclick=()=>{
play(v.id.videoId, v.snippet.title);
};

results.appendChild(div);
});
}

function play(id,title){
videoPlayer.src=`https://www.youtube.com/embed/${id}?autoplay=1`;

const item=document.createElement("div");
item.innerText=title;
playlist.appendChild(item);
}
