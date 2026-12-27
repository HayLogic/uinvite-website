const refresh = document.querySelector("#refresh");
const list = document.querySelector("#list");
const summary = document.querySelector("[role=status]");
async function loadReplies() {
  refresh.disabled = true;
  summary.textContent = "Բեռնվում է…";
  list.replaceChildren();
  try {
    const rows = await requestReplies();
    const cards = document.createDocumentFragment();
    let total = 0;
    for (const row of rows) {
      const data = { ...row, ...row.data };
      const yes = data.attendance === "yes";
      const count = yes ? Number(data.guest_count ?? data.guests_count) : 0;
      const valid = Number.isSafeInteger(count) && count > 0;
      if (valid) total += count;
      const side =
        data.side === "bride"
          ? "Հարսի կողմից"
          : data.side === "groom"
            ? "Փեսայի կողմից"
            : "Կողմը նշված չէ";
      const card = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = row.name || data.name;
      card.append(
        name,
        side,
        document.createElement("br"),
        yes ? "Կմասնակցի" : "Չի մասնակցի",
        " · Հյուրերի թիվը՝ " + (yes && !valid ? "—" : count),
      );
      if (data.message) card.append(document.createElement("br"), data.message);
      cards.append(card);
    }
    list.append(cards);
    summary.textContent = rows.length
      ? "Պատասխաններ՝ " + rows.length + " · Հաստատված հյուրեր՝ " + total
      : "Դեռ պատասխաններ չկան։";
  } catch {
    summary.textContent = "Չհաջողվեց բեռնել պատասխանները։ Խնդրում ենք կրկին փորձել։";
  } finally {
    refresh.disabled = false;
  }
}
refresh.onclick = loadReplies;
loadReplies();
