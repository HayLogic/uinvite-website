const locket = document.querySelector("#locket");
const invitation = document.querySelector("#invitation");
const music = document.querySelector("#music");
const sound = document.querySelector("#sound");
function syncSound() {
  sound.classList.toggle("playing", !music.paused);
  sound.title = music.paused ? "Միացնել երաժշտությունը" : "Անջատել երաժշտությունը";
  sound.setAttribute("aria-label", sound.title);
}
music.addEventListener("play", syncSound);
music.addEventListener("pause", syncSound);
syncSound();
function startMusic() {
  music.play().catch(syncSound);
}
sound.onclick = () => (music.paused ? startMusic() : music.pause());
locket.onclick = () => {
  if (invitation.hidden) {
    invitation.hidden = false;
    startMusic();
    locket.setAttribute("aria-expanded", "true");
    locket.querySelector("span").textContent = "Դիտել հրավիրատոմսը ↓";
  } else {
    document.querySelector("#card").focus({ preventScroll: true });
    invitation.scrollIntoView();
  }
};
const form = document.querySelector("#reply");
const extra = document.querySelector("#extra");
const output = form.querySelector("output");
extra.disabled = true;
form.oninput = () => {
  output.textContent = "";
  extra.disabled = extra.hidden = form.elements.coming.value !== "yes";
};
form.onsubmit = async (e) => {
  e.preventDefault();
  const submit = form.querySelector("button");
  if (submit.disabled) return;
  const fields = new FormData(form);
  const attendance = fields.get("coming");
  const payload = {
    template_code: eventCode,
    name: fields.get("guest").trim(),
    attendance,
    side: fields.get("side"),
    guest_count: attendance === "yes" ? Number(fields.get("count")) : 0,
    message: fields.has("ride") ? "Տրանսպորտի կարիք ունեմ" : "",
  };
  submit.disabled = true;
  form.inert = true;
  output.textContent = "Ուղարկվում է…";
  try {
    await requestReplies({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    form.replaceChildren(output);
    output.textContent = "Շնորհակալություն։ Ձեր պատասխանը ստացվել է։";
  } catch {
    output.textContent =
      "Չհաջողվեց հաստատել պատասխանի ստացումը։ Խնդրում ենք ստուգել կապը և կրկին փորձել։";
    submit.disabled = false;
  } finally {
    form.inert = false;
  }
};

const weddingTime = Date.parse("2027-07-07T11:00:00+04:00");
const digits = document.querySelectorAll("#clock span");
function updateCountdown() {
  const remaining = Math.ceil((weddingTime - Date.now()) / 1000);
  if (remaining <= 0) {
    document.querySelector(".countdown h2").textContent = "Մեր հարսանիքը";
    document.querySelector("#clock").replaceWith("07․07․2027");
    return;
  }
  const values = [
    Math.floor(remaining / 86400),
    Math.floor(remaining / 3600) % 24,
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ];
  digits.forEach((digit, i) => (digit.textContent = String(values[i]).padStart(2, "0")));
  setTimeout(updateCountdown, 1000 - (Date.now() % 1000));
}
updateCountdown();
