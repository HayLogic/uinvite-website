const countdown = document.querySelector("#countdown-value");
const deadline = Date.parse(document.querySelector("#promotion-deadline").dateTime);

function updateCountdown() {
  const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const days = Math.floor(remaining / 86400);
  const hours = Math.floor(remaining / 3600) % 24;
  const minutes = Math.floor(remaining / 60) % 60;
  const seconds = remaining % 60;
  countdown.textContent = remaining
    ? `${days} օր · ${hours} ժ · ${minutes} ր · ${seconds} վ`
    : "Հետհաշվարկն ավարտվել է։";
  countdown.hidden = false;
  if (remaining) window.setTimeout(updateCountdown, 1000);
}

updateCountdown();

const discounts = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
const tokenKey = "uinvite-black-friday-gift-token";
const storageKey = "uinvite-black-friday-gift";
const boxes = document.querySelector(".boxes");
const buttons = [...boxes.querySelectorAll(".box")];
const result = document.querySelector(".result");
const title = document.querySelector("#prize-title");
const hint = document.querySelector("#hint");
let selection;

function readSelection() {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (!Number.isInteger(saved?.box) || !buttons[saved.box] || !discounts.includes(saved.discount)) {
    return null;
  }
  return saved;
}

function reveal(saved, focusResult) {
  selection = saved;
  boxes.dataset.picked = "";
  for (const [index, button] of buttons.entries()) {
    button.disabled = true;
    const isOpen = index === saved.box;
    button.classList.toggle("is-open", isOpen);

    const label = button.querySelector(".box-discount");
    const otherDiscount = saved.boxDiscounts?.[index];
    if (!isOpen && discounts.includes(otherDiscount)) {
      const text = `-${otherDiscount}%`;
      label.textContent = text;
      label.hidden = false;
      button.setAttribute("aria-label", `Չընտրված տուփ ${index + 1}, ${text}`);
    }
  }

  const code = saved.code ?? `BF-${saved.discount}`;
  const number = saved.number ? `№${saved.number}` : "";
  const reference = [number, code].filter(Boolean).join(" — ");
  title.textContent = `Շնորհավորում ենք։ Սև ուրբաթի շրջանակներում դուք ստանում եք -${saved.discount}% զեղչ։`;
  document.querySelector("#terms").textContent = "Ուղարկիր նվերիդ տվյալները՝ զեղչը հաստատելու համար։";
  document.querySelector("#prize-code").textContent = reference;
  const message = `Բարև Ձեզ։ Սև ուրբաթի նվեր՝ ${reference}։ Զեղչը՝ ${saved.discount}%։`;
  document.querySelector("#send").href = `https://wa.me/37477198238?text=${encodeURIComponent(message)}`;
  document.querySelector("#claim-error").hidden = true;
  result.hidden = false;
  hint.hidden = true;
  if (focusResult) title.focus();
}

function showStorageError() {
  for (const button of buttons) button.disabled = true;
  hint.hidden = true;
  document.querySelector("#storage-error").hidden = false;
}

async function pick(box) {
  const saved = readSelection();
  if (saved) {
    reveal(saved, true);
    return;
  }

  let token = localStorage.getItem(tokenKey);
  if (!token || !/^[a-f0-9]{32}$/.test(token)) {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    token = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    localStorage.setItem(tokenKey, token);
  }

  const response = await fetch("/black-friday-gift/claim.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, box }),
  });
  if (!response.ok) throw new Error("Gift service unavailable");
  const prize = await response.json();
  if (!Number.isInteger(prize?.box) || !buttons[prize.box] ||
      !discounts.includes(prize.discount) || !Number.isInteger(prize.number) || prize.number < 101 ||
      !/^BF-[A-F0-9]{16}$/.test(prize.code)) {
    throw new Error("Invalid gift result");
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify(prize));
  } finally {
    reveal(prize, true);
  }
}

try {
  const saved = readSelection();
  if (saved) {
    reveal(saved, false);
  } else {
    hint.hidden = false;
    buttons.forEach((button, box) => {
      button.disabled = false;
      button.addEventListener("click", async () => {
        if (selection) return;
        for (const choice of buttons) choice.disabled = true;
        try {
          if (navigator.locks) {
            await navigator.locks.request(storageKey, () => pick(box));
          } else {
            await pick(box);
          }
        } catch {
          if (!selection) {
            document.querySelector("#claim-error").hidden = false;
            for (const choice of buttons) choice.disabled = false;
          }
        }
      });
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey || selection) return;
    try {
      const saved = readSelection();
      if (saved) reveal(saved, false);
    } catch {
      showStorageError();
    }
  });
} catch {
  showStorageError();
}

document.querySelector("#copy").addEventListener("click", async () => {
  const status = document.querySelector("#copy-status");
  const code = document.querySelector("#prize-code").textContent;
  try {
    await navigator.clipboard.writeText(code);
    status.textContent = "Կոդը պատճենված է։";
  } catch {
    status.textContent = "Չհաջողվեց պատճենել։ Նշիր կոդը և պատճենիր այն ձեռքով։";
  }
});
