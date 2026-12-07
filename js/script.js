"use strict";

// Tutorial popup (only exists on some pages)
const lukTutorial = document.getElementById("luk_tutorial");
if (lukTutorial) {
  lukTutorial.addEventListener("click", () => {
    document.getElementById("stage_tutorial").classList.add("hidden");
  });
}

// Fish popups (only exist on the fish page)
const popups = {
  kuglefisk: "popup_kuglefisk",
  klovnefisk: "popup_klovnfisk",
  seahorse: "popup_seahorse"
};

for (const fishId in popups) {
  const fish = document.getElementById(fishId);
  const popup = document.getElementById(popups[fishId]);
  if (!fish || !popup) continue;
  fish.addEventListener("click", () => popup.classList.add("open"));
}

document.querySelectorAll(".popup .close").forEach(cross => {
  cross.addEventListener("click", () => {
    cross.parentElement.classList.remove("open");
  });
});

const songFile = document.body.dataset.song;

if (songFile) {
  const song = new Audio(songFile);
  song.loop = true;
  song.volume = 0.4;

  song.addEventListener("error", () => {
    console.warn("Can't load the song:", songFile);
  });

  // try to start straight away (works if you arrived by clicking a link)
  song.play().catch(() => {
    // blocked by the browser: start on the first click or key press
    const start = () => song.play();
    document.addEventListener("click", start, { once: true });
    document.addEventListener("keydown", start, { once: true });
  });
}

/*
const fishDetails = {
   "kuglefisk": {
    name: "Kuglefisk",
    info: "Kuglefisken spiser blandt andet små skaldyr og snegle.",
    popupImage: "img/popup_kuglefisk.svg",
    size: "10-35 cm. (Den kan blive 2-3 gange større, når den bliver bange!)",
    habitat: "Koralrev, klipper og sandbund i havet",
    color: "Hvid, brun, blålig, gul og grønlig",
    lifespan: "2-15 år",
    specialAbility: "Kuglefisken har næsten ingen hals! Derfor ryger maden direkte ned i maven, når den sluger noget.",
    audio: "sound/Puffer.mp3",
    clickSound: "sound/puffer carrot.mp3", 
  },
 
    "klovefisk":{
    name: "Klovnfisk",
    info: "Klovnfisken spiser små dyr i vandet og lidt alger.",
    popupImage: "img/popup_klovnfisk.svg",
    size: "8-16 cm",
    habitat: "Den bor mellem søanemoner i koralrev.",
    color: "Orange med hvide striber",
    lifespan: "6-12 år",
    specialAbility: "Klovnfisken kan tåle søanemonens gift, som ellers kan skade andre fisk!",
    audio: "sound/Klovnkfisk.mp3",
    clickSound: "sound/nemo.mp3",
  },
  
    "seahorse":{
    name: "Søhest",
    info: "De har ingen halefinne, så de bruger en lille finne på ryggen til at bevæge sig med og holder fast i tang med deres gribehale.",
    popupImage: "img/popup_seahorse.svg",
    size: "Ca. 1.3-35 cm",
    habitat: "Græs arealer eller korealer",
    color: "Kan skifte farve! Oftes gul, brun eller grøn",
    lifespan: "Op til 5 år",
    specialAbility: "Faren bliver gravid!",
    audio: "sound/Gul kirug.mp3",
    clickSound: "sound/Fish sound.wav",
  }W
};

*/