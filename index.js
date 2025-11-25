const pianokeys = document.querySelectorAll(".piano-keys .key ");
const volumeSlider = document.querySelector(".volume-slider input");
const keysCheckbox = document.querySelector(".keys-checkbox input");

let allkeys = [];
let audio = new Audio("music/a.mp3");
const playTune = (key) => {
  audio.src = `music/${key}.mp3`;
  audio.play();

  const clickedKey = document.querySelector(`[data-key="${key}"]`);
  clickedKey.classList.add("active");
  setTimeout(() => {
    clickedKey.classList.remove("active");
  }, 150);
};

pianokeys.forEach((key) => {
  allkeys.push(key.dataset.key);
  key.addEventListener("click", () => playTune(key.dataset.key));
});
const handleVolumne = (e) => {
  audio.volume = e.target.value;
};
const showHideKeys = () => {
  pianokeys.forEach((key) => key.classList.toggle("hide"));
};
const pressedKey = (e) => {
  if (allkeys.includes(e.key)) playTune(e.key);
};
keysCheckbox.addEventListener("click", showHideKeys);
volumeSlider.addEventListener("input", handleVolumne);
document.addEventListener("keydown", pressedKey);
