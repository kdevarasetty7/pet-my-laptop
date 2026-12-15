const $ = (id) => document.getElementById(id);
const names = ["fox", "frog", "cat", "bunny", "duck", "panda", "penguin", "turtle", "pig", "axolotl"];
const defaults = { collide: false, sound: false, total: 0,
  buddies: names.slice(0, 4).map((name, id) => ({ id, name, size: 48, baby: false })) };
let state;
const store = chrome.storage.local;
const save = (change) => { Object.assign(state, change); store.set(change); render(); };
const make = (tag, props) => Object.assign(document.createElement(tag), props);

function render() {
  $("collide").textContent = "Collide: " + (state.collide ? "on" : "off");
  $("sound").textContent = "Sound: " + (state.sound ? "on" : "off");
  $("removeAll").textContent = `Remove all (${state.buddies.length})`;
  $("total").textContent = state.total;
  $("rows").replaceChildren(...state.buddies.map((b) => {
    const update = (change) => save({ buddies: state.buddies.map((o) => (o.id === b.id ? { ...o, ...change } : o)) });
    const kind = make("select", { ariaLabel: "Animal" });
    names.forEach((n) => kind.add(new Option(n, n)));
    kind.value = b.name;
    kind.onchange = () => update({ name: kind.value });
    const size = make("select", { ariaLabel: "Size" });
    [["Small", 36], ["Normal", 48], ["Large", 72]].forEach(([t, v]) => size.add(new Option(t, v)));
    size.value = b.size;
    size.onchange = () => update({ size: Number(size.value) });
    const baby = make("input", { type: "checkbox", checked: b.baby });
    baby.onchange = () => update({ baby: baby.checked });
    const label = make("label");
    label.append(baby, "Baby");
    const remove = make("button", { textContent: "Remove", onclick: () => save({ buddies: state.buddies.filter((o) => o.id !== b.id) }) });
    const row = make("li");
    row.append(kind, size, label, remove);
    return row;
  }));
}

async function tell(message) {
  const [tab] = await (globalThis.browser || chrome).tabs.query({ active: true, currentWindow: true });
  try {
    await (globalThis.browser || chrome).tabs.sendMessage(tab.id, message);
    if (message === "edit") window.close();
  } catch {
    $("note").textContent = "This page can't be edited. Try a normal website, or refresh it.";
  }
}

$("add").onclick = () => {
  if (state.buddies.length >= 10) return;
  const id = Date.now();
  save({ buddies: [...state.buddies, { id, name: names[state.buddies.length % names.length], size: 48, baby: false }] });
};
$("removeAll").onclick = () => save({ buddies: [] });
$("collide").onclick = () => save({ collide: !state.collide });
$("sound").onclick = () => save({ sound: !state.sound });
$("edit").onclick = () => tell("edit");
$("clear").onclick = () => tell("clear");
store.get(defaults, (s) => { state = s; render(); });
