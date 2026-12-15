const buddies = window.BlockBuddies;
const rows = document.getElementById("rows");
const sizes = { Small: 36, Normal: 48, Large: 72 };
const make = (tag, props) => Object.assign(document.createElement(tag), props);

function addRow(name) {
  if (rows.children.length >= 10) return;
  const row = make("li");
  const kind = make("select", { ariaLabel: "Animal" });
  buddies.names.forEach((n) => kind.add(new Option(n, n)));
  kind.value = name;
  const size = make("select", { ariaLabel: "Size" });
  Object.keys(sizes).forEach((n) => size.add(new Option(n, n)));
  size.value = "Normal";
  const baby = make("input", { type: "checkbox" });
  const babyLabel = make("label");
  babyLabel.append(baby, " Baby");
  const remove = make("button", { textContent: "Remove" });
  const spawn = () => buddies.add(kind.value, Math.round(sizes[size.value] * (baby.checked ? 0.6 : 1)));
  let pet = spawn();
  row.buddy = () => pet;
  row.addEventListener("change", () => { buddies.remove(pet); pet = spawn(); });
  remove.addEventListener("click", () => { buddies.remove(pet); row.remove(); });
  row.append(kind, size, babyLabel, remove);
  rows.append(row);
}

document.getElementById("add").addEventListener("click", () => addRow(buddies.names[rows.children.length % buddies.names.length]));
document.getElementById("clear").addEventListener("click", () => {
  [...rows.children].forEach((row) => { buddies.remove(row.buddy()); row.remove(); });
});
document.getElementById("collide").addEventListener("change", (e) => buddies.setCollide(e.target.checked));
buddies.names.slice(0, 8).forEach(addRow);
