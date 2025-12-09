const $ = (id) => document.getElementById(id);

async function fetchHistory() {
  const res = await fetch("/api/passwords?limit=10");
  const data = await res.json();

  const list = $("history");
  list.innerHTML = "";
  data.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.value}`;
    list.appendChild(li);
  });
}

$("generateBtn").addEventListener("click", async () => {
  const params = new URLSearchParams({
    length: $("length").value,
    upper: $("upper").checked,
    lower: $("lower").checked,
    digits: $("digits").checked,
    symbols: $("symbols").checked,
  });

  const res = await fetch(`/api/passwords/generate?${params.toString()}`);
  const data = await res.json();

  if (data.error) {
    $("result").textContent = data.error;
    return;
  }

  $("result").textContent = data.value;
  fetchHistory();
});

fetchHistory();
