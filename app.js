/* ==========================================================
   app.js  |  Lógica da página (JavaScript externo)
   Usa os dados de data.js (variável P). Contém: tela inicial,
   telas de aula, progresso salvo, laboratórios e rotas (#html...)
   ========================================================== */

const $ = (s) => document.querySelector(s),
  ic = { html: "</>", css: "{ }", js: "JS" };
const D = { html: {}, css: {}, js: {} },
  K = { html: 0, css: 0, js: 0 };
try {
  Object.assign(D, JSON.parse(localStorage.getItem("prog") || "{}"));
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem("prog", JSON.stringify(D));
  } catch (e) {}
};
const hl = (t) =>
  t
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(
      /(&lt;!--[\s\S]*?--&gt;|\/\/.*)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*"|'[^']*')|\b(function|const|let|var|if|else|for|new|class|return|switch)\b|\b(\d+(?:px|%)?)\b|([\w-]+)(?=\s*:)/g,
      (m, c, tg, st, kw, nu, pr) =>
        c
          ? `<i class="c">${m}</i>`
          : tg
            ? `<i class="t">${m}</i>`
            : st
              ? `<i class="s">${m}</i>`
              : kw
                ? `<i class="k">${m}</i>`
                : nu
                  ? `<i class="n">${m}</i>`
                  : pr
                    ? `<i class="p">${m}</i>`
                    : m,
    );
const FN = { html: "index.html", css: "estilo.css", js: "app.js" };
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
/* cor do texto que fica legível em cima de uma cor (amarelo usa texto escuro) */
const oc = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 >
    150
    ? "#1b1500"
    : "#fff";
};
/* ---- Trilha em ordem: HTML -> CSS -> JavaScript ---- */
const ORDER = ["html", "css", "js"];
// primeira aula ainda não concluída (as anteriores precisam estar feitas)
const fu = (k) => {
  const n = P[k].L.length;
  for (let i = 0; i < n; i++) if (!D[k][i]) return i;
  return n;
};
const cnt = (k) => fu(k);
const full = (k) => fu(k) >= P[k].L.length;
const locked = (k) => {
  const x = ORDER.indexOf(k);
  return x > 0 && !full(ORDER[x - 1]);
};
const nextPart = (k) => ORDER[ORDER.indexOf(k) + 1];
const prevName = (k) => P[ORDER[ORDER.indexOf(k) - 1]].n;
function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.className = "sh";
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (t.className = ""), 2200);
}
/* home */
const typeTo = (el, txt, sp) => {
  let i = 0;
  (function s() {
    el.textContent = txt.slice(0, ++i);
    if (i < txt.length) setTimeout(s, sp);
  })();
};
(function () {
  typeTo($("#tp"), " aprender --trilha web", 60);
  const W = ["HTML", "CSS", "JavaScript"];
  let wi = 0,
    ci = 0,
    del = false;
  (function t() {
    const w = W[wi];
    ci += del ? -1 : 1;
    $("#ty").textContent = w.slice(0, ci);
    let d = del ? 60 : 110;
    if (!del && ci == w.length) {
      del = true;
      d = 1200;
    } else if (del && ci == 0) {
      del = false;
      wi = (wi + 1) % 3;
      d = 300;
    }
    setTimeout(t, d);
  })();
  // brilho que acompanha o mouse/dedo no topo
  $(".hero").onpointermove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
  };
  // links do menu rolam suavemente até a seção
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-to]");
    if (!a) return;
    e.preventDefault();
    const t = document.getElementById(a.dataset.to);
    t && t.scrollIntoView({ behavior: "smooth" });
  });
  // barra de progresso da rolagem
  addEventListener(
    "scroll",
    () => {
      const h = document.documentElement;
      $("#sp").style.width =
        (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100 + "%";
    },
    { passive: true },
  );
})();
/* aparecer ao rolar + contador */
const io =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (es) =>
          es.forEach((x) => {
            if (!x.isIntersecting) return;
            x.target.classList.add("in");
            io.unobserve(x.target);
            if (x.target.classList.contains("stats")) count();
          }),
        { threshold: 0.15 },
      )
    : null;
function reveal() {
  document
    .querySelectorAll(".rv:not(.in)")
    .forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
}
function count() {
  document.querySelectorAll("[data-n]").forEach((b) => {
    const n = +b.dataset.n;
    let c = 0;
    const t = setInterval(() => {
      c = Math.min(n, c + Math.max(1, Math.ceil(n / 30)));
      b.textContent = c;
      if (c >= n) clearInterval(t);
    }, 35);
  });
}
/* trilha (mapa das três partes) */
function home() {
  const tot = ORDER.reduce((s, k) => s + P[k].L.length, 0);
  $("#st1").dataset.n = tot;
  $("#st1").textContent = tot;
  $("#hc").innerHTML = ORDER.map((k, x) => {
    const p = P[k],
      n = cnt(k),
      t = p.L.length,
      lk = locked(k);
    const cta = lk
      ? `<button class="btn g" data-lk="${k}">🔒 Conclua o ${prevName(k)}</button>`
      : `<a class="btn pr" href="#${k}">${n >= t ? "Revisar" : n ? "Continuar" : "Começar"} →</a>`;
    return `<div class="nd rv ${lk ? "lk" : ""}" style="--c:${p.c};--oc:${oc(p.c)}"><div class="no">${lk ? "🔒" : x + 1}</div><div class="bx"><h3>${p.n} <small>${t} aulas</small></h3><p>${p.t}. ${p.s}</p><div class="mini"><i style="width:${(n / t) * 100}%"></i></div><small class="mut">${n} de ${t} concluídas</small><div class="tp">${p.L.map((l) => `<span>${l[0]}</span>`).join("")}</div><div class="row2">${cta}<button class="btn g" data-tp>Ver temas ▾</button></div></div></div>`;
  }).join("");
  $("#hc").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const nd = b.closest(".nd");
    if (b.hasAttribute("data-tp")) {
      nd.classList.toggle("op");
      b.textContent = nd.classList.contains("op")
        ? "Ocultar temas ▴"
        : "Ver temas ▾";
    } else if (b.dataset.lk) {
      toast("🔒 Conclua o " + prevName(b.dataset.lk) + " primeiro!");
      nd.classList.remove("shake");
      void nd.offsetWidth;
      nd.classList.add("shake");
    }
  };
  demo();
  layers();
  reveal();
}
/* simulação: aula concluída libera a próxima */
let dd = 0;
function demo() {
  const N = P.html.L.slice(0, 4).map((l) => l[0]);
  $("#dm").innerHTML =
    `<small class="eb">teste a regra</small>` +
    N.map(
      (t, i) =>
        `<div class="dl ${i < dd ? "ok" : i > dd ? "lk" : ""}"><span>${i < dd ? "✅" : i > dd ? "🔒" : "▶️"}</span><span>Aula ${i + 1}: ${t}</span><button class="btn" data-i="${i}" ${i == dd ? "" : "hidden"}>Concluir</button></div>`,
    ).join("") +
    `<div class="mini" style="--c:var(--cy)"><i style="width:${(dd / N.length) * 100}%"></i></div><p class="hint">${dd >= N.length ? "🎉 Parte concluída! A próxima abre." : "Toque em Concluir para liberar a próxima aula."}</p>` +
    (dd ? `<button class="btn g" data-r>↺ Testar de novo</button>` : "");
}
$("#dm").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.hasAttribute("data-r")) dd = 0;
  else dd++;
  demo();
};
/* camadas: HTML + CSS + JavaScript */
const LY = { h: true, c: false, j: false };
let likes = 0;
function layers() {
  const { h, c, j } = LY;
  const btn = [
    ["h", "HTML", "#e44d26"],
    ["c", "CSS", "#2965f1"],
    ["j", "JavaScript", "#d4a600"],
  ]
    .map(
      ([k, n, col]) =>
        `<button aria-pressed="${LY[k]}" data-k="${k}" style="--c:${col};--oc:${oc(col)}">${n}: ${LY[k] ? "ligado" : "desligado"}</button>`,
    )
    .join("");
  const msg = !h
    ? "Ligue o HTML para ver a página."
    : c && j
      ? "As três juntas: estrutura, visual e interação!"
      : c
        ? "HTML + CSS: ficou bonito, mas o botão ainda não faz nada."
        : j
          ? "HTML + JavaScript: o botão funciona, mas sem estilo."
          : "Só HTML: a estrutura, sem estilo e sem ação.";
  const code =
    (h
      ? "<h3>Meu cartão</h3>\n<p>Aprendendo web</p>\n<button>Curtir</button>"
      : "") +
    (c
      ? "\n\n.cartao {\n  background: #7c5cff;\n  border-radius: 18px;\n}"
      : "") +
    (j ? "\n\nbotao.onclick = () => {\n  curtidas++;\n};" : "");
  $("#ly").innerHTML =
    `<div class="lyr">${btn}</div><div class="two"><div class="pvw">${h ? `<div class="card0 ${c ? "sty" : ""}"><h3>Meu cartão</h3><p>Aprendendo web</p><button id="lk0">${j ? "❤ Curtir (" + likes + ")" : "Curtir"}</button></div>` : "😶 Sem HTML não existe página"}</div><div class="code fin" id="cd0"></div></div><p class="hint">${msg}</p>`;
  $("#cd0").innerHTML = hl(code || "/* ligue uma camada */");
  const l = $("#lk0");
  if (l)
    l.onclick = () => {
      if (LY.j) {
        likes++;
        layers();
      }
    };
}
$("#ly").onclick = (e) => {
  const b = e.target.closest("[data-k]");
  if (b) {
    LY[b.dataset.k] = !LY[b.dataset.k];
    layers();
  }
};
/* confete ao concluir uma parte */
function burst() {
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("span");
    s.className = "bt";
    s.textContent = ["🎉", "✨", "💻", "⭐"][i % 4];
    s.style.cssText = `left:${50 + (Math.random() - 0.5) * 30}%;--dx:${(Math.random() - 0.5) * 600}px;--dy:${-200 - Math.random() * 300}px`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1400);
  }
}
/* atalhos do teclado nas aulas */
addEventListener("keydown", (e) => {
  if (
    !$("#s-lang").classList.contains("on") ||
    /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)
  )
    return;
  if (e.key == "ArrowRight") $("#nx").click();
  else if (e.key == "ArrowLeft") $("#pv").click();
});
/* lang */
let cur = "html",
  tm;
function type(el, txt) {
  clearTimeout(tm);
  el.className = "code";
  el.innerHTML = "";
  let i = 0;
  (function s() {
    el.innerHTML = hl(txt.slice(0, ++i));
    if (i < txt.length) tm = setTimeout(s, 22);
    else el.classList.add("fin");
  })();
}
function lang(k) {
  cur = k;
  const p = P[k];
  K[k] = Math.min(fu(k), p.L.length - 1); // começa na primeira aula pendente
  document.documentElement.style.setProperty("--ac", p.c);
  document.documentElement.style.setProperty("--aoc", oc(p.c));
  const pills = ORDER.map((x) =>
    locked(x)
      ? `<span class="lk">🔒 ${P[x].n}</span>`
      : `<a href="#${x}" class="${x == k ? "cu" : ""}">${P[x].n}</a>`,
  ).join("");
  $("#s-lang").innerHTML =
    `<div class="top"><div class="w"><div class="bar"><a class="btn g" href="#inicio" style="padding:8px 16px">← Início</a><div class="sw">${pills}</div></div>
<div class="hd"><div class="ring" id="rg"><span id="rp"></span></div><div><h1>${p.n}</h1><p>${p.s}</p></div></div></div></div>
<main class="w"><div class="chips" id="chips"></div><div id="vc"></div><div class="nv"><button class="btn g" id="pv">← Anterior</button><button class="btn" id="dn"></button><button class="btn g" id="nx">Próxima →</button></div><p class="hint" id="ht"></p>
<div class="pk" data-pk></div><div class="lab" id="lab"></div></main>`;
  $("#pv").onclick = () => go(K[k] - 1);
  $("#nx").onclick = () => {
    const i = K[k],
      n = p.L.length;
    if (i == n - 1) {
      const nx = nextPart(k);
      if (nx && !locked(nx)) location.hash = "#" + nx;
    } else go(i + 1);
  };
  $("#dn").onclick = () => {
    const i = K[k],
      n = p.L.length,
      nx = nextPart(k);
    if (D[k][i]) return;
    D[k][i] = true;
    save();
    if (i == n - 1) {
      burst();
      toast(
        nx
          ? "🎉 " + p.n + " concluído! " + P[nx].n + " liberado 🔓"
          : "🏆 Parabéns! Você concluiu toda a trilha!",
      );
      go(i);
    } else {
      toast("✓ Aula concluída! A próxima foi liberada 🔓");
      go(i);
      setTimeout(() => {
        if (cur == k && K[k] == i) go(i + 1);
      }, 700);
    }
  };
  go(K[k]);
  lab(k);
  pkMontarTodos();
}
function go(i) {
  const k = cur,
    p = P[k],
    n = p.L.length;
  const mx = Math.min(fu(k), n - 1); // última aula liberada
  if (i > mx) {
    toast("🔒 Conclua a aula " + (mx + 1) + " primeiro!");
    return;
  }
  i = Math.max(0, i);
  K[k] = i;
  const l = p.L[i],
    last = i == n - 1,
    nx = nextPart(k);
  $("#chips").innerHTML = p.L.map(
    (_, j) =>
      `<button class="ch ${j == i ? "cu" : ""} ${D[k][j] ? "dn" : ""} ${j > mx ? "lk" : ""}" data-j="${j}" aria-label="Aula ${j + 1}${j > mx ? " bloqueada" : ""}">${j > mx ? "🔒" : j + 1}</button>`,
  ).join("");
  $("#chips").onclick = (e) => {
    const j = e.target.closest(".ch");
    if (j) go(+j.dataset.j);
  };
  const pc = Math.round((cnt(k) / n) * 100);
  $("#rg").style.setProperty("--p", pc);
  $("#rp").textContent = pc + "%";
  $("#vc").innerHTML =
    `<div class="vc"><small>AULA ${String(i + 1).padStart(2, "0")} DE ${n}</small><h2>${l[0]}</h2><p>${l[1]}</p>${l[2] ? `<div class="win"><span class="d"></span><span class="d"></span><span class="d"></span><b>${FN[k]}</b><button id="cp">Copiar</button></div><div class="code" style="border-radius:0 0 12px 12px"></div>` : ""}</div>`;
  if (l[2]) {
    type($("#vc .code"), l[2]);
    $("#cp").onclick = () => {
      try {
        navigator.clipboard.writeText(l[2]).then(
          () => toast("📋 Código copiado!"),
          () => toast("Não foi possível copiar"),
        );
      } catch (e) {
        toast("Não foi possível copiar");
      }
    };
  }
  const ok = !!D[k][i];
  $("#pv").disabled = i == 0;
  $("#dn").textContent = ok ? "✓ Concluída" : "Marcar como concluída";
  $("#dn").disabled = ok;
  $("#nx").textContent = last && nx ? "Ir para " + P[nx].n + " →" : "Próxima →";
  $("#nx").disabled = !ok || (last && !nx);
  $("#ht").textContent = ok
    ? ""
    : "🔒 Marque como concluída para liberar " +
      (!last
        ? "a aula " + (i + 2)
        : nx
          ? "o " + P[nx].n
          : "a conclusão da trilha") +
      ".";
  const c = $("#chips .cu");
  c && c.scrollIntoView({ inline: "center", block: "nearest" });
}
function lab(k) {
  const L = $("#lab");
  if (k == "html") {
    L.innerHTML = `<h3>🧪 Laboratório HTML</h3><p class="sub">Escolha uma tag, digite um texto e veja o resultado.</p><div class="row"><select id="s"><option value="h1">Título (h1)</option><option value="p">Parágrafo (p)</option><option value="b">Negrito (b)</option><option value="i">Itálico (i)</option><option value="a">Link (a)</option><option value="ul">Lista (ul)</option></select><input type="text" id="t" value="Meu texto"></div><div class="code fin" id="cd"></div><br><div id="out"></div>`;
    const u = () => {
      const t = esc($("#t").value),
        k = $("#s").value;
      const h =
        k == "a"
          ? `<a href="#">${t}</a>`
          : k == "ul"
            ? `<ul><li>${t}</li><li>Outro item</li></ul>`
            : `<${k}>${t}</${k}>`;
      $("#cd").innerHTML = hl(h);
      $("#out").innerHTML = h;
    };
    $("#s").onchange = $("#t").oninput = u;
    u();
  } else if (k == "css") {
    L.innerHTML = `<h3>🧪 Laboratório CSS</h3><p class="sub">Mexa nas propriedades e veja a caixa mudar.</p><div class="row">Cor <input type="color" id="co" value="#2965f1"> Padding <input type="range" id="pa" min="0" max="50" value="16"> Borda <input type="range" id="br" min="0" max="60" value="12"> Opacity <input type="range" id="op" min="20" max="100" value="100"> Sombra <input type="checkbox" id="sh"></div><div id="box">Minha caixa</div><div class="code fin" id="cd"></div>`;
    const u = () => {
      const v = (id) => $("#" + id).value,
        sh = $("#sh").checked;
      $("#box").style.cssText =
        `background:${v("co")};padding:${v("pa")}px;border-radius:${v("br")}px;opacity:${v("op") / 100};box-shadow:${sh ? "4px 4px 14px #0006" : "none"}`;
      $("#cd").innerHTML = hl(
        `.caixa{\n  background:${v("co")};\n  padding:${v("pa")}px;\n  border-radius:${v("br")}px;\n  opacity:${v("op") / 100};\n  box-shadow:${sh ? "4px 4px 14px gray" : "none"};\n}`,
      );
    };
    L.querySelectorAll("input").forEach((i) => (i.oninput = u));
    u();
  } else {
    L.innerHTML = `<h3>🧪 Laboratório JavaScript</h3><p class="sub">Lista de tarefas, como no projeto da Aula 20.</p><div class="row"><input type="text" id="ti" placeholder="Nova tarefa..."><button class="btn" id="ad">Adicionar</button></div><ul id="tl"></ul>`;
    let T = [];
    const r = () => {
      $("#tl").innerHTML = T.length
        ? T.map(
            (x, i) =>
              `<li class="${x.d ? "ok" : ""}"><input type="checkbox" data-i="${i}" ${x.d ? "checked" : ""}><span>${esc(x.t)}</span><button class="btn g" data-x="${i}">✕</button></li>`,
          ).join("")
        : "<li>Nenhuma tarefa ainda.</li>";
    };
    const add = () => {
      const v = $("#ti").value.trim();
      if (v) {
        T.push({ t: v, d: false });
        $("#ti").value = "";
        r();
      }
    };
    $("#ad").onclick = add;
    $("#ti").onkeydown = (e) => e.key == "Enter" && add();
    $("#tl").onclick = (e) => {
      const d = e.target.dataset;
      if (d.x !== undefined) T.splice(+d.x, 1);
      else if (d.i !== undefined) T[+d.i].d = e.target.checked;
      else return;
      r();
    };
    r();
  }
}

/* ==========================================================
   Bruto (pitbull) e Pixel (robô): bonecos 3D de verdade
   - são desenhados em 3D pela placa de vídeo (WebGL), com luz, sombra
     e acabamento de plástico de impressora 3D (linhas de camada)
   - a cabeça e os olhos seguem o mouse ou o dedo
   - arraste para girar o boneco; toque para ele reagir
   Tudo aqui começa com "pk" de propósito, para não misturar com o resto.
   Se o aparelho não tiver WebGL, os bonecos simplesmente não aparecem.
   ========================================================== */
const PKNOMES = ["Bruto, o pitbull", "Pixel, o robô"];
const PKVS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const PKFS = `precision highp float;
uniform vec2 uRes;
uniform float uTime, uChar, uBounce, uJaw, uBlink, uHappy, uYaw;
uniform vec2 uHead, uLook;

float sdSphere(vec3 p, float r) { return length(p) - r; }
float sdEll(vec3 p, vec3 r) { float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / k1; }
float sdCap(vec3 p, vec3 a, vec3 b, float r) { vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }
float sdRBox(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r; }
float sdCyl(vec3 p, float r, float h) { vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h); return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)); }
float sdTorus(vec3 p, vec2 t) { vec2 q = vec2(length(p.xz) - t.x, p.y); return length(q) - t.y; }
vec2 U(vec2 a, vec2 b) { return a.x < b.x ? a : b; }
vec2 S(vec2 a, vec2 b, float k) { float h = clamp(0.5 + 0.5 * (b.x - a.x) / k, 0.0, 1.0); float d = mix(b.x, a.x, h) - k * h * (1.0 - h); return vec2(d, h > 0.5 ? a.y : b.y); }
vec3 rotY(vec3 q, float a) { float c = cos(a), s = sin(a); return vec3(c * q.x - s * q.z, q.y, s * q.x + c * q.z); }

vec3 headLocal(vec3 p, vec3 neck, float up) {
  vec3 q = rotY(p - neck, uHead.x);
  float cx = cos(uHead.y), sx = sin(uHead.y);
  q = vec3(q.x, cx * q.y - sx * q.z, sx * q.y + cx * q.z);
  return q - vec3(0.0, up, 0.0);
}

vec2 dogHead(vec3 h) {
  vec3 hs = vec3(abs(h.x), h.y, h.z);
  float sg = h.x < 0.0 ? -1.0 : 1.0;
  float jo = uJaw;
  vec2 r = vec2(sdEll(h, vec3(0.98, 0.84, 0.9)), 1.0);
  r = S(r, vec2(sdSphere(hs - vec3(0.66, -0.22, 0.2), 0.5), 1.0), 0.28);
  r = S(r, vec2(sdRBox(h - vec3(0.0, -0.28, 0.97), vec3(0.4, 0.25, 0.42), 0.2), 2.0), 0.2);
  r = S(r, vec2(sdEll(h - vec3(0.0, 0.05, 0.78), vec3(0.2, 0.2, 0.3)), 1.0), 0.15);
  r = U(r, vec2(sdEll(h - vec3(0.0, -0.08, 1.4), vec3(0.23, 0.15, 0.13)), 3.0));
  r = U(r, vec2(sdCap(h, vec3(0.0, -0.2, 1.4), vec3(0.0, -0.44, 1.36), 0.03), 3.0));
  r = U(r, vec2(sdCap(hs, vec3(0.0, -0.44, 1.36), vec3(0.36, -0.47 - 0.05 * uJaw, 1.2), 0.03), 3.0));
  r = U(r, vec2(sdRBox(h - vec3(0.0, -0.5 - 0.3 * jo, 0.9), vec3(0.28, 0.1, 0.36), 0.09), 2.0));
  float tk = clamp(jo * 4.0, 0.0, 1.0);
  r = U(r, vec2(sdCap(hs, vec3(0.24, -0.46, 1.22), vec3(0.24, -0.46 - 0.15 * tk, 1.22), 0.05), 4.0));
  r = U(r, vec2(sdEll(h - vec3(0.0, -0.5 - 0.1 * jo, 0.88), vec3(0.3, 0.1 + 0.1 * jo, 0.4)), 7.0));
  r = U(r, vec2(sdEll(h - vec3(0.0, -0.6 - 0.26 * jo, 1.05), vec3(0.17, 0.05, 0.3) * (0.25 + 0.75 * jo)), 7.0));
  float bl = 1.0 - 0.92 * uBlink;
  vec3 e = hs - vec3(0.37, 0.17, 0.78);
  r = U(r, vec2(sdEll(e, vec3(0.17, 0.16 * bl, 0.13)), 4.0));
  vec3 pe = e - vec3(uLook.x * 0.05 * sg, uLook.y * 0.04, 0.08);
  r = U(r, vec2(sdSphere(pe, 0.098), 3.0));
  r = U(r, vec2(sdSphere(pe - vec3(0.032, 0.045, 0.07), 0.03), 4.0));
  r = S(r, vec2(sdCap(hs, vec3(0.56, 0.38 + 0.04 * uHappy, 0.66), vec3(0.16, 0.46 + 0.12 * uHappy, 0.82), 0.065), 1.0), 0.08);
  vec3 er = hs - vec3(0.7, 0.66, 0.0);
  float ca = cos(0.8), sa = sin(0.8);
  er.xy = vec2(ca * er.x - sa * er.y, sa * er.x + ca * er.y);
  er.z -= er.y * 0.25;
  r = S(r, vec2(sdRBox(er, vec3(0.17, 0.2, 0.04), 0.1), 1.0), 0.1);
  return r;
}

vec2 mapDog(vec3 p, vec3 f) {
  vec2 r = vec2(sdCyl(p - vec3(0.0, -1.64, 0.0), 1.5, 0.14) - 0.05, 8.0);
  vec3 q = vec3(abs(f.x), f.y, f.z);
  vec2 b = vec2(sdEll(f - vec3(0.0, -0.95, -0.05), vec3(1.22, 0.84, 0.95)), 1.0);
  b = S(b, vec2(sdSphere(q - vec3(0.78, -0.62, 0.22), 0.46), 1.0), 0.2);
  b = U(b, vec2(sdEll(f - vec3(0.0, -0.92, 0.55), vec3(0.54, 0.6, 0.48)), 2.0));
  b = S(b, vec2(sdCap(q, vec3(0.64, -0.9, 0.4), vec3(0.68, -1.38, 0.68), 0.3), 1.0), 0.14);
  b = U(b, vec2(sdEll(q - vec3(0.7, -1.44, 0.82), vec3(0.34, 0.2, 0.38)), 2.0));
  b = S(b, vec2(sdEll(f - vec3(0.0, -0.28, 0.02), vec3(0.8, 0.6, 0.72)), 1.0), 0.2);
  r = U(r, b);
  vec3 c = f - vec3(0.0, -0.34, 0.05);
  c.z *= 0.92;
  r = U(r, vec2(sdTorus(c, vec2(0.74, 0.12)), 5.0));
  r = U(r, vec2(sdEll(f - vec3(0.0, -0.66, 0.76), vec3(0.18, 0.18, 0.06)), 6.0));
  r = U(r, dogHead(headLocal(f, vec3(0.0, -0.4, 0.0), 0.88)));
  return r;
}

vec2 mapBot(vec3 p, vec3 f) {
  vec2 r = vec2(sdCyl(p - vec3(0.0, -1.64, 0.0), 1.5, 0.14) - 0.05, 8.0);
  vec3 q = vec3(abs(f.x), f.y, f.z);
  vec2 b = vec2(sdRBox(f - vec3(0.0, -0.98, 0.0), vec3(0.82, 0.5, 0.6), 0.28), 9.0);
  b = U(b, vec2(sdRBox(f - vec3(0.0, -0.95, 0.58), vec3(0.34, 0.2, 0.04), 0.03), 12.0));
  b = U(b, vec2(sdSphere(q - vec3(1.02, -0.82, 0.0), 0.3), 10.0));
  r = U(r, b);
  r = U(r, vec2(sdCyl(f - vec3(0.0, -0.4, 0.0), 0.28, 0.15), 10.0));
  vec3 h = headLocal(f, vec3(0.0, -0.4, 0.0), 0.88);
  vec3 hs = vec3(abs(h.x), h.y, h.z);
  float sg = h.x < 0.0 ? -1.0 : 1.0;
  vec2 hd = vec2(sdRBox(h, vec3(0.95, 0.68, 0.68), 0.34), 9.0);
  hd = U(hd, vec2(sdRBox(h - vec3(0.0, 0.02, 0.66), vec3(0.72, 0.44, 0.1), 0.1), 11.0));
  float bl = 1.0 - 0.9 * uBlink;
  vec3 e = hs - vec3(0.34, 0.08, 0.8) - vec3(uLook.x * 0.09 * sg, uLook.y * 0.07, 0.0);
  hd = U(hd, vec2(sdRBox(e, vec3(0.13, 0.2 * bl * (1.0 - 0.6 * uHappy), 0.02), 0.05), 12.0));
  hd = U(hd, vec2(sdRBox(h - vec3(0.0, -0.26, 0.8), vec3(0.16 + 0.1 * uHappy, 0.035 + 0.05 * uJaw, 0.02), 0.025), 12.0));
  hd = U(hd, vec2(sdCyl(vec3(h.z, hs.x - 1.0, h.y), 0.24, 0.1), 10.0));
  hd = U(hd, vec2(sdCap(h, vec3(0.0, 0.7, 0.0), vec3(0.0, 1.16, 0.0), 0.055), 10.0));
  hd = U(hd, vec2(sdSphere(h - vec3(0.0, 1.26, 0.0), 0.14), 13.0));
  r = U(r, hd);
  return r;
}

vec2 map(vec3 p) {
  vec3 q = rotY(p, uYaw);
  vec3 f = q - vec3(0.0, uBounce, 0.0);
  return uChar < 0.5 ? mapDog(q, f) : mapBot(q, f);
}

vec3 matCol(float id) {
  if (id < 1.5) return vec3(0.78, 0.36, 0.17);
  if (id < 2.5) return vec3(0.97, 0.92, 0.82);
  if (id < 3.5) return vec3(0.04, 0.04, 0.05);
  if (id < 4.5) return vec3(0.96, 0.96, 0.94);
  if (id < 5.5) return vec3(0.12, 0.36, 0.9);
  if (id < 6.5) return vec3(1.0, 0.78, 0.18);
  if (id < 7.5) return vec3(0.82, 0.22, 0.3);
  if (id < 8.5) return vec3(0.33, 0.27, 0.68);
  if (id < 9.5) return vec3(0.93, 0.95, 0.98);
  if (id < 10.5) return vec3(0.1, 0.72, 0.78);
  if (id < 11.5) return vec3(0.03, 0.05, 0.1);
  if (id < 12.5) return vec3(0.4, 1.0, 1.0);
  return vec3(1.0, 0.62, 0.15);
}

vec3 calcN(vec3 p) {
  vec2 e = vec2(1.0, -1.0) * 0.0015;
  return normalize(e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x + e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x);
}
float shadow(vec3 ro, vec3 rd) {
  float res = 1.0, t = 0.04;
  for (int i = 0; i < 14; i++) {
    float h = map(ro + rd * t).x;
    res = min(res, 10.0 * h / t);
    t += clamp(h, 0.05, 0.5);
    if (res < 0.001 || t > 5.0) break;
  }
  return clamp(res, 0.0, 1.0);
}
float calcAO(vec3 p, vec3 n) {
  float o = 0.0, s = 1.0;
  for (int i = 0; i < 3; i++) {
    float h = 0.03 + 0.16 * float(i);
    float d = map(p + n * h).x;
    o += (h - d) * s;
    s *= 0.7;
  }
  return clamp(1.0 - 1.5 * o, 0.0, 1.0);
}

void main() {
  vec2 uv = (2.0 * gl_FragCoord.xy - uRes) / uRes.y;
  float dist = uChar < 0.5 ? 5.5 : 6.7;
  vec3 ta = vec3(0.0, uChar < 0.5 ? -0.5 : -0.16, 0.0);
  vec3 ro = ta + vec3(0.0, 0.75, dist);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + 2.6 * ww);
  float pxA = 2.0 / (uRes.y * 2.6);
  vec3 bc = vec3(0.0, uChar < 0.5 ? -0.2 : 0.25, 0.0);
  vec3 oc = ro - bc;
  float bb = dot(oc, rd);
  float disc = bb * bb - (dot(oc, oc) - 8.4);
  if (disc < 0.0) { gl_FragColor = vec4(0.0); return; }
  float sq = sqrt(disc);
  float t = max(0.0, -bb - sq);
  float tmax = -bb + sq;
  vec2 h = vec2(0.0);
  bool hit = false;
  float md = 1e9, tm = t;
  vec2 hm = vec2(0.0);
  for (int i = 0; i < 64; i++) {
    h = map(ro + rd * t);
    float rr = h.x / t;
    if (rr < md) { md = rr; tm = t; hm = h; }
    if (h.x < 0.0008 * t) { hit = true; break; }
    t += h.x * 0.92;
    if (t > tmax) break;
  }
  float alpha = 1.0;
  if (!hit) {
    alpha = 1.0 - smoothstep(0.0, pxA * 1.3, md);
    if (alpha <= 0.0) { gl_FragColor = vec4(0.0); return; }
    t = tm;
    h = hm;
  }
  vec3 pos = ro + rd * t;
  vec3 n = calcN(pos);
  float id = h.y;
  float lp = 0.0483 / (t * pxA);
  float ly = sin(pos.y * 130.0) * clamp((lp - 2.2) / 3.5, 0.0, 1.0);
  n = normalize(n + vec3(0.0, 0.14 * ly, 0.0) * (1.0 - abs(n.y)));
  vec3 col = matCol(id) * (0.965 + 0.035 * ly);
  vec3 L1 = normalize(vec3(-0.55, 0.85, 0.65));
  vec3 L2 = normalize(vec3(0.85, 0.15, 0.45));
  float dif = dot(n, L1) * 0.5 + 0.5;
  dif *= dif;
  float sh = shadow(pos + n * 0.02, L1);
  float ao = calcAO(pos, n);
  float d2 = clamp(dot(n, L2) * 0.5 + 0.5, 0.0, 1.0);
  vec3 amb = mix(vec3(0.2, 0.17, 0.27), vec3(0.45, 0.5, 0.68), n.y * 0.5 + 0.5);
  vec3 lin = amb * ao * 0.7 + vec3(1.2, 1.05, 0.9) * dif * (0.3 + 0.7 * sh) * 1.0 + vec3(0.22, 0.32, 0.6) * d2 * ao * 0.5;
  vec3 H = normalize(L1 - rd);
  float gloss = (id > 5.5 && id < 6.5) || (id > 10.5 && id < 11.5) ? 90.0 : 24.0;
  float spe = pow(clamp(dot(n, H), 0.0, 1.0), gloss) * sh * ((id > 5.5 && id < 6.5) || (id > 10.5 && id < 11.5) ? 0.9 : 0.22);
  float fre = pow(1.0 + dot(n, rd), 3.0);
  col = col * lin + spe + fre * 0.18 * vec3(0.6, 0.7, 1.0) * ao;
  if (id > 11.5 && id < 12.5) col = matCol(id) * 1.25;
  if (id > 12.5) col = matCol(id) * (1.0 + 0.35 * sin(uTime * 4.0));
  col = pow(clamp(col, 0.0, 1.0), vec3(0.4545));
  gl_FragColor = vec4(col * alpha, alpha);
}
`;
let PKS = [];
let pkM = null;
let pkT = -1e4;
let pkNivel = 0; // 0 = qualidade total, 1 = 30 quadros por segundo, 2 = 30 quadros e um pouco menos de resolução
let pkLast = 0;
let pkAcc = 0;
let pkN = 0;
let pkOff = false;
const pkLim = (v) => Math.max(-1, Math.min(1, v));
function pkSom(tipo) {
  try {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    const x = pkSom.x || (pkSom.x = new A()),
      o = x.createOscillator(),
      g = x.createGain(),
      n = x.currentTime;
    if (tipo == "latido") {
      o.type = "sawtooth";
      o.frequency.setValueAtTime(260, n);
      o.frequency.exponentialRampToValueAtTime(90, n + 0.18);
    } else {
      o.type = "square";
      o.frequency.setValueAtTime(660, n);
      o.frequency.setValueAtTime(990, n + 0.07);
    }
    g.gain.setValueAtTime(0.12, n);
    g.gain.exponentialRampToValueAtTime(0.001, n + 0.22);
    o.connect(g);
    g.connect(x.destination);
    o.start();
    o.stop(n + 0.25);
  } catch (e) {}
}
function pkEmoji(c, e) {
  const b = c.getBoundingClientRect(),
    s = document.createElement("span");
  s.className = "pk-em";
  s.textContent = e;
  s.style.left = b.left + b.width / 2 + "px";
  s.style.top = b.top + b.height * 0.2 + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1200);
}
function pkGL(c) {
  const gl = c.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!gl) return null;
  const sh = (t, src) => {
    const o = gl.createShader(t);
    gl.shaderSource(o, src);
    gl.compileShader(o);
    return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null;
  };
  const v = sh(gl.VERTEX_SHADER, PKVS),
    f = sh(gl.FRAGMENT_SHADER, PKFS);
  if (!v || !f) return null;
  const p = gl.createProgram();
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const a = gl.getAttribLocation(p, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = {};
  [
    "uRes",
    "uTime",
    "uChar",
    "uBounce",
    "uJaw",
    "uBlink",
    "uHappy",
    "uYaw",
    "uHead",
    "uLook",
  ].forEach((n) => (u[n] = gl.getUniformLocation(p, n)));
  gl.clearColor(0, 0, 0, 0);
  return { gl, u };
}
function pkClique(s, t) {
  if (s.who == 0) {
    s.bark = t + 450;
    s.bv = 3;
    s.happy = 1;
    pkSom("latido");
    pkEmoji(s.c, "🐾");
  } else {
    s.yv += 22;
    s.bv = 2.4;
    s.happy = 1;
    pkSom("bip");
    pkEmoji(s.c, "✨");
  }
}
function pkMontar(box) {
  if (box.dataset.ok || pkOff) return;
  box.dataset.ok = 1;
  const par = [0, 1].map((who) => {
    const c = document.createElement("canvas");
    c.className = "pk-c";
    c.tabIndex = 0;
    c.setAttribute("role", "button");
    c.setAttribute(
      "aria-label",
      PKNOMES[who] + ": toque ou arraste para brincar",
    );
    const g = pkGL(c);
    return g && { c, gl: g.gl, u: g.u, who };
  });
  if (par.some((x) => !x)) {
    pkOff = true;
    box.hidden = true;
    return;
  }
  const inn = document.createElement("div");
  inn.className = "pk-in";
  par.forEach((s) => inn.appendChild(s.c));
  box.appendChild(inn);
  par.forEach((s) => {
    Object.assign(s, {
      lt: 0,
      sig: "",
      yaw: 0,
      yv: 0,
      hx: 0,
      hy: 0,
      lx: 0,
      ly: 0,
      jaw: 0,
      blink: 0,
      nb: 1500,
      bt: 0,
      happy: 0,
      b: 0,
      bv: 0,
      bark: 0,
      drag: false,
      mv: 0,
      px: 0,
      vis: true,
    });
    s.lose = () => {
      const e = s.gl.getExtension("WEBGL_lose_context");
      e && e.loseContext();
    };
    s.c.onpointerdown = (e) => {
      s.drag = true;
      s.mv = 0;
      s.px = e.clientX;
      try {
        s.c.setPointerCapture(e.pointerId);
      } catch (_) {}
    };
    s.c.onpointermove = (e) => {
      if (!s.drag) return;
      const dx = e.clientX - s.px;
      s.px = e.clientX;
      s.mv += Math.abs(dx);
      s.yaw += dx * 0.013;
      s.yv = dx * 0.9;
    };
    s.c.onpointerup = s.c.onpointercancel = () => {
      if (s.drag && s.mv < 6) pkClique(s, performance.now());
      s.drag = false;
    };
    s.c.onkeydown = (e) => {
      if (e.key == "Enter" || e.key == " ") {
        e.preventDefault();
        pkClique(s, performance.now());
      }
    };
    if ("IntersectionObserver" in window)
      new IntersectionObserver((es) => (s.vis = es[0].isIntersecting)).observe(
        s.c,
      );
    PKS.push(s);
  });
}
function pkMontarTodos() {
  document.querySelectorAll("[data-pk]").forEach(pkMontar);
}
["pointermove", "pointerdown"].forEach((ev) =>
  document.addEventListener(
    ev,
    (e) => {
      pkM = { x: e.clientX, y: e.clientY };
      pkT = performance.now();
    },
    { passive: true },
  ),
);
function pkLoop(t) {
  requestAnimationFrame(pkLoop);
  if (document.hidden || !PKS.length) return;
  const dt = Math.min(0.05, (t - pkLast) / 1000 || 0.016),
    a = 1 - Math.exp(-dt * 9);
  pkLast = t;
  PKS = PKS.filter((s) => s.c.isConnected || (s.lose(), false));
  const ocioso = t - pkT > 3500 || !pkM;
  let n = 0;
  PKS.forEach((s) => {
    const b = s.c.getBoundingClientRect();
    if (!s.vis || b.width < 10) return;
    n++;
    const esc =
        Math.min(2, Math.max(devicePixelRatio || 1, 1.5)) *
        (pkNivel >= 2 ? 0.85 : 1),
      W = Math.round(b.width * esc),
      H = Math.round(b.height * esc);
    if (s.c.width != W || s.c.height != H) {
      s.c.width = W;
      s.c.height = H;
    }
    const cx = b.left + b.width / 2,
      cy = b.top + b.height * 0.35;
    let lx, ly;
    if (!ocioso) {
      lx = pkLim((pkM.x - cx) / (innerWidth * 0.35));
      ly = pkLim((pkM.y - cy) / (innerHeight * 0.45));
    } else {
      const f = Math.floor(t / 2300) % 4;
      lx = [s.who ? -1 : 1, 0, s.who ? 0.7 : -0.7, 0][f];
      ly = [0.1, -0.3, 0.1, 0.3][f];
    }
    s.hx += (lx * 0.65 - s.hx) * a;
    s.hy += (-ly * 0.35 - s.hy) * a;
    s.lx += (lx - s.lx) * Math.min(1, a * 1.6);
    s.ly += (-ly - s.ly) * Math.min(1, a * 1.6);
    const jawT =
      s.who == 0
        ? t < s.bark
          ? 0.9
          : 0.1 + 0.05 * Math.sin(t / 260)
        : t < s.bark
          ? 0.6
          : s.happy * 0.5;
    s.jaw += (jawT - s.jaw) * Math.min(1, a * 1.8);
    if (t > s.nb) {
      s.bt = t;
      s.nb = t + 2400 + Math.random() * 3000;
    }
    s.blink = t - s.bt < 130 ? 1 : 0;
    s.happy = Math.max(0, s.happy - dt * 0.7);
    s.bv -= 14 * dt;
    s.b += s.bv * dt;
    if (s.b < 0) {
      s.b = 0;
      s.bv = 0;
    }
    if (!s.drag) {
      const alvo = Math.round(s.yaw / 6.2832) * 6.2832;
      s.yv += (alvo - s.yaw) * 14 * dt;
      s.yv *= Math.exp(-dt * 4.5);
      s.yaw += s.yv * dt;
    }
    const sig = [
      s.hx,
      s.hy,
      s.lx,
      s.ly,
      s.jaw,
      s.blink,
      s.happy,
      s.b,
      s.yaw,
      W,
      H,
    ]
      .map((v) => Math.round(v * 400))
      .join();
    const folga = pkNivel >= 1 || ocioso ? 33 : 0;
    if (t - s.lt < folga || (sig == s.sig && t - s.lt < (s.who ? 70 : 600)))
      return;
    s.sig = sig;
    s.lt = t;
    const gl = s.gl,
      u = s.u;
    gl.viewport(0, 0, W, H);
    gl.uniform2f(u.uRes, W, H);
    gl.uniform1f(u.uTime, t / 1000);
    gl.uniform1f(u.uChar, s.who);
    gl.uniform1f(u.uBounce, s.b);
    gl.uniform1f(u.uJaw, s.jaw);
    gl.uniform1f(u.uBlink, s.blink);
    gl.uniform1f(u.uHappy, Math.min(1, s.happy));
    gl.uniform1f(u.uYaw, s.yaw);
    gl.uniform2f(u.uHead, s.hx, s.hy);
    gl.uniform2f(u.uLook, s.lx, s.ly);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });
  // se o aparelho estiver devagar, baixa a qualidade sozinho
  if (n) {
    pkAcc += dt;
    if (++pkN >= 40) {
      if (pkN / pkAcc < 24 && pkNivel < 2) pkNivel++;
      pkN = 0;
      pkAcc = 0;
    }
  }
}
requestAnimationFrame(pkLoop);
pkMontarTodos();

/* router */
function route() {
  const k = location.hash.slice(1);
  if (P[k] && locked(k)) {
    toast("🔒 Conclua o " + prevName(k) + " primeiro!");
    location.hash = "#inicio";
    return;
  }
  const ok = P[k];
  $("#s-inicio").classList.toggle("on", !ok);
  $("#s-lang").classList.toggle("on", !!ok);
  scrollTo(0, 0);
  if (ok) {
    lang(k);
  } else {
    document.documentElement.style.setProperty("--ac", "#7c5cff");
    document.documentElement.style.setProperty("--aoc", "#fff");
    home();
  }
}
$("#rs").onclick = function () {
  const b = this;
  if (!b.dataset.s) {
    b.dataset.s = 1;
    b.textContent = "Toque de novo para confirmar";
    setTimeout(() => {
      delete b.dataset.s;
      b.textContent = "↺ Reiniciar progresso";
    }, 3000);
    return;
  }
  ORDER.forEach((x) => {
    D[x] = {};
    K[x] = 0;
  });
  save();
  delete b.dataset.s;
  b.textContent = "↺ Reiniciar progresso";
  toast("Progresso reiniciado");
  home();
};
addEventListener("hashchange", route);
route();
/* tema claro/escuro: o botão aparece em todas as telas */
function setTema(n) {
  document.documentElement.dataset.theme = n;
  const b = $("#tg");
  b.textContent = n == "light" ? "🌙" : "☀️";
  b.title =
    n == "light" ? "Mudar para o tema escuro" : "Mudar para o tema claro";
  b.setAttribute("aria-label", b.title);
}
let tema0 = "dark";
try {
  tema0 = localStorage.getItem("tema") || "dark";
} catch (e) {}
setTema(tema0);
$("#tg").onclick = () => {
  const n =
    document.documentElement.dataset.theme == "light" ? "dark" : "light";
  setTema(n);
  try {
    localStorage.setItem("tema", n);
  } catch (e) {}
};
