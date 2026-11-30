/* =====================================================================
   EDIT THIS PART ONLY. Everything on the site comes from CONFIG.
   - Keep the "quote marks" and the commas between items.
   - Don't type the characters < or > inside your text.
   - PHOTOS: put pictures in the "photos" folder and write the path,
     e.g. "photos/us1.jpg". Leave "" to show a placeholder.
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
  coverPhoto: "",                       // photo inside the frame

  /* PAGE 2: song + dedication */
  song: {
    src: "song.m4a",                    // your song file
    title: "Prettiest Thing I’ve Ever Seen",
    artist: "LANY",
    cover: "photos/cover-photo.jpg",                          // album art or a photo
    dedication: "Choosing this song because we both LOVE Lany" },

  /* PAGE 3: letter */
  letter: {
    title: "Dear Mia,",
    paragraphs: [
      "I honestly don't know where to begin, because seeing you reach this milestone makes me feel so many things at once. I'm so proud of you, and I hope you know just how much you deserve this moment.",
      "Now look at you, cap, gown, and every late night finally paid off. I am so proud of you.",
      "Whatever comes next, I hope God eases your path and filled it with barakah along the way."
    ],
    signOff: "Sincerely, Iman",
    photo: "",
    sticker: "so proud of you"
  },

  /* PAGE 4: memories (add or remove photos freely) */
  memoriesTitle: "MEMORIES",
  photos: [
    { src: "", caption: "day one" },
    { src: "", caption: "exam week survivors" },
    { src: "photos/road-trip.jpg", caption: "to more random road trip! ps: buat passport pls" },
    { src: "", caption: "so much coffee" },
    { src: "", caption: "group project chaos" },
    { src: "", caption: "almost there" }
  ],

  /* PAGE 5: final wish */
  finale: {
    photo: "",
    big: "Congrats",
    word: "GRADUATE",
    button: "reveal my final wish",
    heading: "Congratulations!",
    text: "Write your final graduation wish here. Keep it short and from the heart."
  }
};

/* ======================= code below: no need to edit ======================= */
const $ = s => document.querySelector(s), C = CONFIG;
const cap = '<svg class="ic"><use href="#cap"/></svg>';
const pic = (src, alt) => src ? `<img src="${src}" alt="${alt || ""}" loading="lazy">` : cap;

$("#t1").textContent = C.titleTop;  $("#t2").textContent = C.titleBottom;
$("#sub").textContent = C.subtitle; $("#start").textContent = C.startButton;
$("#coverBox").innerHTML = pic(C.coverPhoto, "Cover photo");

$("#dedic").innerHTML = C.song.dedication;
$("#song").textContent = C.song.title; $("#artist").textContent = C.song.artist;
$("#songCov").innerHTML = pic(C.song.cover, "Cover");

$("#nb").innerHTML = `<p class="to">${C.letter.title}</p>${C.letter.paragraphs.map(p => `<p>${p}</p>`).join("")}<p class="sg">${C.letter.signOff}</p>`;
$("#letPh").innerHTML = `<div class="in">${pic(C.letter.photo, "Photo")}</div>`;
$("#stk").textContent = C.letter.sticker;

$("#memT").textContent = C.memoriesTitle;
$("#gal").innerHTML = C.photos.map((p, i) => `<button class="pol" type="button" data-i="${i}" style="--r:${[-4,3,-2,4,-3,2][i%6]}deg;--d:${-i*.7}s"><span class="im in">${pic(p.src, p.caption)}</span><span class="cp">${p.caption}</span></button>`).join("");
document.querySelectorAll(".pol").forEach(b => b.onclick = () => {
  const p = C.photos[b.dataset.i];
  $("#lbBox").innerHTML = `<div class="in">${pic(p.src, p.caption)}</div><p class="scr">${p.caption}</p>`;
  $("#lb").showModal();
});
$("#lb").onclick = () => $("#lb").close();

$("#finBox").innerHTML = pic(C.finale.photo, "Photo");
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
