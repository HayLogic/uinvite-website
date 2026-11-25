const discounts = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
const storageKey = "uinvite-black-friday-gift";
const group = document.querySelector(".boxes");
const boxes = Array.from(group.querySelectorAll(".box"));
const result = document.querySelector(".result");

function readSelection() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (
      saved &&
      Number.isInteger(saved.box) &&
      boxes[saved.box] &&
      discounts.includes(saved.discount)
    ) {
      return saved;
    }
  } catch {
    // The gift still works when browser storage is unavailable.
  }
  return null;
}

function reveal({ box, discount }) {
  group.dataset.picked = "";
  boxes[box].classList.add("is-open");
  for (const button of boxes) button.disabled = true;
  result.textContent = `Քո զեղչը՝ ${discount}%`;
}

let selection = readSelection();
if (selection) {
  reveal(selection);
} else {
  boxes.forEach((button, box) => {
    button.disabled = false;
    button.addEventListener("click", () => {
      if (selection) return;
      selection = readSelection() ?? {
        box,
        discount: discounts[Math.floor(Math.random() * discounts.length)],
      };
      try {
        localStorage.setItem(storageKey, JSON.stringify(selection));
      } catch {
        // Keep the selection for the current page even without storage.
      }
      reveal(selection);
    });
  });
}
