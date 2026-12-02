/* =====================================================================
   EDIT THIS PART ONLY. Everything on the site comes from CONFIG.
   - Keep the "quote marks" and the commas between items.
   - Don't type the characters < or > inside your text.
   - PHOTOS: put pictures in the "photos" folder and write the path,
     e.g. "photos/us1.jpg". Leave "" to show a placeholder.
   - PHOTO CROP: every photo is cropped to fit its frame. To move the crop,
     change pos: "50% 30%" next to the photo (first number = left/right,
     second = up/down, 0% is the top, 100% is the bottom). Face cut off at
     the top? Use a smaller second number, like "50% 10%". Cut off at the
     bottom? Use a bigger one, like "50% 60%". No pos means "50% 30%".
   - MUSIC: song.src can be an .mp3 in this folder ("song.mp3") or a direct
     link to an audio file. YouTube/Spotify links won't play. It never
     autoplays; your friend has to tap play.
   ===================================================================== */
const CONFIG = {
  friendName: "Mia",
  year: "2026",

  /* PAGE 1: title */
  titleTop: "You",
  titleBottom: "Did It!",
  subtitle: "a little gift for your big day, Mia",
  startButton: "open your surprise",
  coverPhoto: "photos/opening-mia.png", coverPos: "50% 100%",                       // photo inside the frame

  /* PAGE 2: song + dedication */
  song: {
    src: "song.m4a",                    // your song file (sits next to index.html)
    title: "Prettiest Thing I’ve Ever Seen",
    artist: "LANY",
    cover: "photos/cover-photo.jpg", coverPos: "50% 30%",                          // album art or a photo
    dedication: "picked this song because we both LOVE Lanyyyy"
  },

  /* PAGE 3: letter */
  letter: {
    title: "Dear Mia,",
    paragraphs: [
      "I honestly don't know where to begin, because seeing you reach this milestone makes me feel so many things at once. I'm so proud of youuu and I hope you know just how much you deserve this moment.",
      "You've made it to a point in life where the things we once talked about, dreamed about, and worked so hard for are slowly becoming reality. And now, here you are, graduating. I hope you take a moment to look back at all the versions of yourself that brought you here — the tired you, the overwhelmed you, the days when things didn't go as planned and the you who kept going anyway.",
      "I'm so grateful that I got to be part of your journey, even in the smallest ways. Thank you for the laughter, the memories, the conversations, the silly moments and for simply being someone I can rely on. I don't think we always realise how special it is to have people in our lives who make certain chapters so much more meaningful, but I hope you know that you are one of those people to me.",
      "As you step into another chapter of your life, I hope you never feel pressured to have everything figured out. You don't have to have all the answers and you don't have to rush into becoming everything you think you're supposed to be. It's okay if life doesn't unfold exactly the way you imagined it. I hope you find opportunities that excite you, people who genuinely appreciate you and places that feel like home.",
      "More than anything, I hope life is gentle with you. I hope all the goodness you have given to the people around you finds its way back to you in ways you never expected. I hope you never lose the parts of yourself that make you who you are and I hope you continue to grow into someone you are proud of, not just someone the world expects you to become.",
      "Congratulations on your graduation. This is not just the end of a chapter, but the beginning of so many beautiful possibilities. Wherever life takes you from here, I hope you always remember that you have come so far and that you deserve to be proud of yourself.",
      "Thank you for being you and thank you for being my friend. I'm so, so proud of you. Here's to everything you've accomplished and all the beautiful things that are yet to come."
    ],
    signOff: "Sincerely,<br>Iman",
    photo: "photos/letter.jpg", pos: "50% 30%",
    sticker: "so proud of youu!"
  },

  /* PAGE 4: memories (add or remove photos freely) */
  memoriesTitle: "MEMORIES",
  photos: [
    { src: "photos/day-one.jpg", caption: "no more going to pagoh together" },
    { src: "photos/road-trip.jpg", pos: "50% 30%", caption: "that one road trip. ps: buat passport pleasee" },
    { src: "photos/coffee.jpg", pos: "50% 30%", caption: "so much coffee (our daily commitment)" },
    { src: "photos/nasi-ayam-kicap.jpg", pos: "50% 30%", caption: "never ending ayam kicap" },
    { src: "photos/lepak.jpg", caption: "to many more lepak and late night curhat" }
  ],

  /* PAGE 5: final wish */
  finale: {
    photo: "photos/graduation.jpg", pos: "50% 30%",
    big: "Congrats",
    word: "GRADUATE",
    button: "reveal my final wish",
    heading: "Congratulations!",
    text: "YEAYYY HABIS DEGREEEEE."
  }
};

/* ======================= code below: no need to edit ======================= */
const $ = s => document.querySelector(s), C = CONFIG;
const cap = '<svg class="ic"><use href="#cap"/></svg>';
const pic = (src, alt, pos) => src ? `<img src="${src}" alt="${alt || ""}" loading="lazy" style="object-position:${pos || "50% 30%"}">` : cap;

$("#t1").textContent = C.titleTop;  $("#t2").textContent = C.titleBottom;
$("#sub").textContent = C.subtitle; $("#start").textContent = C.startButton;
$("#coverBox").innerHTML = pic(C.coverPhoto, "Cover photo", C.coverPos);

$("#dedic").innerHTML = C.song.dedication;
$("#song").textContent = C.song.title; $("#artist").textContent = C.song.artist;
$("#songCov").innerHTML = pic(C.song.cover, "Cover", C.song.coverPos);

$("#nb").innerHTML = `<p class="to">${C.letter.title}</p>${C.letter.paragraphs.map(p => `<p>${p}</p>`).join("")}<p class="sg">${C.letter.signOff}</p>`;
$("#letPh").innerHTML = `<div class="in">${pic(C.letter.photo, "Photo", C.letter.pos)}</div>`;
$("#stk").textContent = C.letter.sticker;

$("#memT").textContent = C.memoriesTitle;
$("#gal").innerHTML = C.photos.map((p, i) => `<button class="pol" type="button" data-i="${i}" style="--r:${[-4,3,-2,4,-3,2][i%6]}deg;--d:${-i*.7}s"><span class="im in">${pic(p.src, p.caption, p.pos)}</span><span class="cp">${p.caption}</span></button>`).join("");
document.querySelectorAll(".pol").forEach(b => b.onclick = () => {
  const p = C.photos[b.dataset.i];
  $("#lbBox").innerHTML = `<div class="in">${pic(p.src, p.caption, p.pos)}</div><p class="scr">${p.caption}</p>`;
  $("#lb").showModal();
});
$("#lb").onclick = () => $("#lb").close();

$("#finBox").innerHTML = pic(C.finale.photo, "Photo", C.finale.pos);
$("#big").textContent = C.finale.big; $("#word").textContent = C.finale.word;
$("#reveal").textContent = C.finale.button;

/* page navigation */
const S = [...document.querySelectorAll(".screen")];
let cur = 0;
$("#dots").innerHTML = S.slice(1).map((_, i) => `<button type="button" data-i="${i+1}" aria-label="Page ${i+1}"></button>`).join("");
function go(n) {
  cur = (n + S.length) % S.length;
  S.forEach((s, i) => { s.classList.toggle("on", i === cur); s.inert = i !== cur; });
  S[cur].scrollTop = 0;
  $("#ctl").hidden = cur === 0;
  $("#next").textContent = cur === S.length - 1 ? "home" : "next";
  document.querySelectorAll("#dots button").forEach(d => d.classList.toggle("on", +d.dataset.i === cur));
}
$("#start").onclick = () => go(1);
$("#next").onclick = () => go(cur + 1);
$("#back").onclick = () => go(cur - 1);
$("#dots").onclick = e => { if (e.target.dataset.i) go(+e.target.dataset.i); };
document.onkeydown = e => { if (cur > 0 && e.key === "ArrowRight") go(cur + 1); if (cur > 0 && e.key === "ArrowLeft") go(cur - 1); };
go(0);

/* music player (never autoplays) */
const a = $("#audio"), fmt = t => isFinite(t) ? Math.floor(t/60) + ":" + String(Math.floor(t%60)).padStart(2,"0") : "0:00";
if (C.song.src) a.src = C.song.src; else $("#nosong").hidden = false;
$("#pp").onclick = () => { if (C.song.src) a.paused ? a.play().catch(() => {}) : a.pause(); };
$("#rw").onclick = () => { a.currentTime = Math.max(0, a.currentTime - 10); };
$("#fw").onclick = () => { a.currentTime += 10; };
a.onplay  = () => { document.body.classList.add("playing");    $("#pp").textContent = "❚❚"; };
a.onpause = () => { document.body.classList.remove("playing"); $("#pp").textContent = "▶"; };
a.ontimeupdate = () => { $("#bar").max = a.duration || 100; $("#bar").value = a.currentTime; $("#cur").textContent = fmt(a.currentTime); $("#dur").textContent = fmt(a.duration); };
$("#bar").oninput = e => { a.currentTime = e.target.value; };

/* final wish + confetti */
function confetti() {
  const col = ["#8a1c35","#c97b84","#c9a35a","#f3ead8","#2a4a8a"], s = ["star","flower","cap","star"];
  let h = "";
  for (let i = 0; i < 44; i++) h += `<svg class="ic conf" style="--x:${Math.random()*100}%;--s:${14+Math.random()*20}px;--c:${col[i%5]};--d:${3+Math.random()*3}s;--dx:${(Math.random()-.5)*160}px;--rot:${Math.random()*720}deg;animation-delay:${Math.random()*1.2}s"><use href="#${s[i%4]}"/></svg>`;
  $("#confetti").innerHTML = h;
  setTimeout(() => $("#confetti").innerHTML = "", 7000);
}
$("#reveal").onclick = () => {
  const w = $("#wish");
  w.innerHTML = `<h3>${C.finale.heading}</h3><p>${C.finale.text}</p>`;
  w.hidden = false;
  w.scrollIntoView({ behavior: "smooth", block: "center" });
  confetti();
  $("#reveal").textContent = "once more?";
};
