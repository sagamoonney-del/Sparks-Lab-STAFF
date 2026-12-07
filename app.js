const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const COLOR = { "Activo": "teal", "En pausa": "or", "Nuevo": "lav", "Por confirmar": "red", "Pendiente": "or", "En curso": "lav", "Listo": "teal" };
const pill = (e) => `<span class="pill ${COLOR[e] || "lav"}">${esc(e)}</span>`;
const iniciales = (n) => n.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

function persona(p, i) {
  const c = ["red", "or", "teal", "lav", "mint"][i % 5];
  const ini = `<span class="${c}">${esc(iniciales(p.nombre))}</span>`;
  return `<article class="persona">
    <div class="fotowrap"${p.audio ? ` data-audio="${esc(p.audio)}" role="button" tabindex="0" title="Toca para escuchar"` : ""}><div class="foto"><img src="${esc(p.foto || "")}" style="transform:scale(${Number(p.zoom) || 1})" alt="Foto de ${esc(p.nombre)}" onerror="this.parentNode.innerHTML=this.dataset.ini" data-ini="${esc(ini)}"></div>${p.audio ? '<span class="badge">🔊</span>' : ""}</div>
    <h3>${esc(p.nombre)}</h3><p>${esc(p.rol)}</p>${p.estado ? pill(p.estado) : ""}</article>`;
}

$("#enlaces-lista").innerHTML = ENLACES.map((e) =>
  `<a class="card" href="${esc(e.url)}" target="_blank" rel="noopener"><h3>${e.icono} ${esc(e.titulo)}</h3><p>${esc(e.texto)}</p></a>`).join("");
$("#direccion-lista").innerHTML = DIRECCION.map(persona).join("");

function pintarIntegrantes() {
  const f = $("#filtro").value;
  const l = INTEGRANTES.filter((p) => !f || p.estado === f);
  $("#integrantes-lista").innerHTML = l.length ? l.map(persona).join("") : '<p class="vacio">No hay integrantes con ese estado.</p>';
}
$("#filtro").addEventListener("change", pintarIntegrantes);
pintarIntegrantes();

$("#tareas-cuerpo").innerHTML = TAREAS.map((t) =>
  `<tr><td>${esc(t.tarea)}</td><td>${esc(t.proyecto)}</td><td>${esc(t.responsable)}</td><td>${esc(t.fecha)}</td><td>${pill(t.estado)}</td></tr>`).join("");
$("#reuniones-lista").innerHTML = REUNIONES.map((r) =>
  `<div class="card"><h3>${esc(r.titulo)}</h3><p>🗓 ${esc(r.cuando)}</p><p>📍 ${esc(r.donde)}</p></div>`).join("");

// Al tocar una foto con audio, se reproduce; si la tocas otra vez, se pausa
let sonando = null;
document.addEventListener("click", (e) => {
  const w = e.target.closest(".fotowrap[data-audio]");
  if (!w) return;
  if (sonando && sonando.w === w && !sonando.a.paused) { sonando.a.pause(); w.classList.remove("sonando"); return; }
  if (sonando) { sonando.a.pause(); sonando.w.classList.remove("sonando"); }
  const a = new Audio(w.dataset.audio);
  sonando = { a, w };
  a.onended = () => w.classList.remove("sonando");
  w.classList.add("sonando");
  a.play().catch(() => w.classList.remove("sonando"));
});
