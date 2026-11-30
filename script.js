/* =====================================================================
   EDIT THIS PART ONLY. Everything on the site comes from CONFIG.
   - Keep the quote marks "like this" and the commas between items.
   - Don't type the characters < or > inside your text.
   - PHOTOS: put your pictures in the "photos" folder, then write the path,
     e.g. src:"photos/us1.jpg". Leave src:"" to show a placeholder.
     type can be "polaroid" or "film".
   - MUSIC: put an .mp3 in the folder (src:"song.mp3") or paste a direct
     link to an audio file. (YouTube/Spotify links won't play here.)
   ===================================================================== */
const CONFIG = {
  friendName: "Aisyah",                 // your friend's name
  yourName:   "Your name",              // shown at the end of the letter
  year:       "2026",
  title:      "YOU DID IT!",            // cut-out letters on the first page
  subtitle:   "a little gift for your big day",

  letterTitle: "Dear Aisyah,",          // LETTER: edit the paragraphs below
  letter: [
    "I still remember the first day we met, both of us pretending we knew where we were going.",
    "Now look at you, cap, gown, and every late night finally paid off. I am so proud of you I could burst.",
    "Whatever comes next, I'll be cheering the loudest from the front row."
  ],
  signOff: "With all my love,",

  photos: [                             // MEMORIES: edit captions and add photo paths
    { src: "", caption: "day one",            type: "polaroid" },
    { src: "", caption: "exam week survivors", type: "film" },
    { src: "", caption: "that one road trip",  type: "polaroid" },
    { src: "", caption: "so much coffee",      type: "polaroid" },
    { src: "", caption: "group project chaos", type: "film" },
    { src: "", caption: "almost there!",       type: "polaroid" }
  ],

  notes: [                              // LITTLE THINGS: label = on the envelope, text = inside
    { label: "open when you doubt yourself", text: "You got through every hard thing so far. You can do the next one too." },
    { label: "remember when…",              text: "Write your funny memory here." },
    { label: "what I admire",               text: "Write what you admire about them here." },
    { label: "our inside joke",             text: "Write your inside joke here." },
    { label: "what I'll miss",              text: "Write what you'll miss here." },
    { label: "for your next chapter",       text: "Whatever you choose, I believe in you." }
  ],

  surprise: {                           // SURPRISE PAGE
    button:  "open me",
    heading: "Congratulations, graduate!",
    text:    "Write your final graduation wish here. Keep it short and from the heart."
  },
  footer: "made with love, just for you",

  music: { src: "", title: "Add your song", artist: "see script.js" }   // MUSIC PLAYER
};

/* ======================= code below: no need to edit ======================= */
const $ = s => document.querySelector(s);
const C = CONFIG;

/* cut-out title: every letter gets its own paper scrap */
const bg = ["#2f5d46","#7f9bb5","#a9bfa4","#1c2f4f","#cfe3f2","#f4efe1"];
const fg = ["#f4efe1","#1c2f4f","#1c2f4f","#f4efe1","#2f5d46","#2f5d46"];
const fonts = ["var(--disp)","var(--type)","Georgia,serif","var(--hand)"];
$("#title").setAttribute("aria-label", C.title);
$("#title").innerHTML = [...C.title].map((c,i) => c === " " ? '<i class="sp"></i>' :
  `<span aria-hidden="true" style="background:${bg[i%6]};color:${fg[i%6]};font-family:${fonts[i%4]};--r:${[-4,3,-2,5,-5,2][i%6]}deg">${c}</span>`).join("");
$("#landingSub").textContent = `${C.subtitle}, for ${C.friendName}`;

/* floating stickers on the first page */
const sym = ["star","flower","cap","star","flower"], fl = ["#2f5d46","#cfe3f2","#f4efe1","#1c2f4f","#7f9bb5"];
for (let i = 0; i < 14; i++) {
  const z = 20 + Math.random() * 26;
  $("#floaters").insertAdjacentHTML("beforeend", `<svg class="ic" style="left:${Math.random()*92}%;top:${Math.random()*90}%;width:${z}px;height:${z}px;color:${fl[i%5]};--t:${3+Math.random()*3}s"><use href="#${sym[i%5]}"/></svg>`);
}

/* open the card */
document.documentElement.classList.add("locked");
$("#openBtn").onclick = () => {
  $("#landing").classList.add("gone");
  $("#app").hidden = false;
  scrollTo(0, 0);
  setTimeout(() => { $("#landing").remove(); document.documentElement.classList.remove("locked"); }, 1000);
};

/* letter */
$("#letterBox").innerHTML = `<span class="tape"></span><div class="stamp"><svg class="ic"><use href="#flower"/></svg>${C.year}</div>
  <p class="to">${C.letterTitle}</p>${C.letter.map(p => `<p>${p}</p>`).join("")}<p class="sig">${C.signOff}<br>${C.yourName}</p>`;

/* gallery */
$("#gallery").innerHTML = C.photos.map((p,i) => `<figure class="ph ${p.type === "film" ? "film" : ""}" style="--r:${[-5,3,-2,4,-4,2][i%6]}deg">
  ${p.type === "film" ? "" : '<span class="tape" style="width:70px;margin-left:-35px"></span>'}
  <div class="img">${p.src ? `<img src="${p.src}" alt="${p.caption}" loading="lazy">` : '<div class="empty"><svg class="ic"><use href="#flower"/></svg>your photo here</div>'}</div>
  <figcaption>${p.caption}</figcaption></figure>`).join("");

/* envelopes */
$("#noteGrid").innerHTML = C.notes.map(n => `<button class="note" type="button" aria-expanded="false"><span class="env"><i class="flap"></i><b>${n.label}</b></span><span class="msg">${n.text}</span></button>`).join("");
document.querySelectorAll(".note").forEach(b => b.onclick = () => b.setAttribute("aria-expanded", b.classList.toggle("open")));

/* surprise + confetti */
$("#surpriseBtn").textContent = C.surprise.button;
$("#foot").textContent = C.footer;
function confetti() {
  const col = ["#2f5d46","#7f9bb5","#a9bfa4","#1c2f4f","#cfe3f2"], s = ["star","flower","star"];
  let h = "";
  for (let i = 0; i < 40; i++) h += `<svg class="ic conf" style="--x:${Math.random()*100}%;--s:${14+Math.random()*18}px;--c:${col[i%5]};--d:${3+Math.random()*3}s;--dx:${(Math.random()-.5)*160}px;--rot:${Math.random()*720}deg;animation-delay:${Math.random()*1.2}s"><use href="#${s[i%3]}"/></svg>`;
  $("#confetti").innerHTML = h;
  setTimeout(() => $("#confetti").innerHTML = "", 7000);
}
$("#surpriseBtn").onclick = () => {
  const w = $("#wish");
  w.innerHTML = `<span class="tape"></span><h3>${C.surprise.heading}</h3><p>${C.surprise.text}</p>`;
  w.hidden = false;
  w.scrollIntoView({ behavior: "smooth", block: "center" });
  confetti();
  $("#surpriseBtn").textContent = "once more?";
};

/* music: never autoplays */
const a = $("#audio");
$("#song").textContent = C.music.title; $("#artist").textContent = C.music.artist;
if (C.music.src) a.src = C.music.src;
$("#play").onclick = () => { if (C.music.src) a.paused ? a.play().catch(() => {}) : a.pause(); };
a.onplay  = () => { $("#player").classList.add("playing");    $("#ico").textContent = "❚❚"; };
a.onpause = () => { $("#player").classList.remove("playing"); $("#ico").textContent = "▶"; };

/* gentle reveal while scrolling */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll("#app section").forEach(s => { s.classList.add("rv"); io.observe(s); });
