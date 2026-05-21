// script.js

const publishBtn = document.getElementById("publishBtn");
const postsContainer = document.getElementById("postsContainer");

const titleInput = document.getElementById("title");
const reflectionInput = document.getElementById("reflection");
const moodInput = document.getElementById("mood");

const imageInput = document.getElementById("imageInput");
const videoInput = document.getElementById("videoInput");

const privatePost = document.getElementById("privatePost");

const totalPosts = document.getElementById("totalPosts");
const favoriteMood = document.getElementById("favoriteMood");

const calendarMood = document.getElementById("calendarMood");

const phrases = [
  "Cada día es una nueva oportunidad para crecer 🌱",
  "Tus emociones también merecen ser escuchadas 💜",
  "No necesitas tener todo resuelto para avanzar ✨",
  "Respira, confía y continúa 🌙",
  "Eres más fuerte de lo que imaginas 🔥",
  "Pequeños pasos también son progreso 🌸"
];

document.getElementById("motivationalPhrase").textContent =
  phrases[Math.floor(Math.random() * phrases.length)];

let posts = JSON.parse(localStorage.getItem("posts")) || [];

renderPosts();

publishBtn.addEventListener("click", () => {

  const title = titleInput.value;
  const reflection = reflectionInput.value;
  const mood = moodInput.value;

  if(title === "" || reflection === ""){
    alert("Completa todos los campos");
    return;
  }

  const imageFile = imageInput.files[0];
  const videoFile = videoInput.files[0];

  let imageURL = "";
  let videoURL = "";

  if(imageFile){
    imageURL = URL.createObjectURL(imageFile);
  }

  if(videoFile){
    videoURL = URL.createObjectURL(videoFile);
  }

  const post = {
    title,
    reflection,
    mood,
    imageURL,
    videoURL,
    private: privatePost.checked,
    date: new Date().toLocaleDateString()
  };

  posts.unshift(post);

  localStorage.setItem("posts", JSON.stringify(posts));

  renderPosts();

  titleInput.value = "";
  reflectionInput.value = "";
  imageInput.value = "";
  videoInput.value = "";
  privatePost.checked = false;

});

function renderPosts(){

  postsContainer.innerHTML = "";
  calendarMood.innerHTML = "";

  let moodCount = {};

  posts.forEach(post => {

    moodCount[post.mood] = (moodCount[post.mood] || 0) + 1;

    const div = document.createElement("div");
    div.classList.add("post");

    div.innerHTML = `
      ${post.imageURL ? `<img src="${post.imageURL}">` : ""}
      ${post.videoURL ? `<video controls src="${post.videoURL}"></video>` : ""}

      <div class="post-content">
        <h3>${post.title}</h3>

        <p>${post.reflection}</p>

        <div class="badges">
          <span class="badge">${post.mood}</span>
          <span class="badge">${post.date}</span>
          ${post.private ? `<span class="badge">🔒 Privado</span>` : ""}
        </div>
      </div>
    `;

    postsContainer.appendChild(div);

    const day = document.createElement("div");
    day.classList.add("dayMood");
    day.textContent = post.mood.split(" ")[0];

    calendarMood.appendChild(day);

  });

  totalPosts.textContent = posts.length;

  let maxMood = "😊";
  let max = 0;

  for(let mood in moodCount){
    if(moodCount[mood] > max){
      max = moodCount[mood];
      maxMood = mood;
    }
  }

  favoriteMood.textContent = maxMood;
}