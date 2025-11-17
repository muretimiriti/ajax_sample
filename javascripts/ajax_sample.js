let currentIndex = 0;
let videos = [];
let dataPromise = null;

const button = document.getElementById("btn");
const titleArea = document.getElementById("title");
const contentArea = document.getElementById("content");
const videoArea = document.getElementById("video");

function renderVideo(video) {
  if (!video) {
    return;
  }
  titleArea.textContent = video.title || "";
  contentArea.textContent = video.content || "";
  videoArea.src = video.url || "about:blank";
}

function handleError(message) {
  titleArea.textContent = "Unable to load videos";
  contentArea.textContent = message;
  videoArea.src = "about:blank";
}

function getData() {
  if (!dataPromise) {
    dataPromise = fetch("ajax.json", { cache: "no-cache" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((json) => {
        if (!Array.isArray(json) || json.length === 0) {
          throw new Error("No video data found.");
        }
        videos = json;
        return videos;
      })
      .catch((error) => {
        console.error("Error fetching video data:", error);
        dataPromise = null; // allow retry on next click
        throw error;
      });
  }
  return dataPromise;
}

function changeVideo() {
  getData()
    .then((videoList) => {
      renderVideo(videoList[currentIndex]);
      currentIndex = (currentIndex + 1) % videoList.length;
    })
    .catch(() => {
      handleError("Please try again later.");
    });
}

if (button) {
  button.addEventListener("click", changeVideo);
}

window.onload = changeVideo;
