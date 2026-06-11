(function () {
  const VER = window.LILI_APP_VERSION || "1.0.0";
  const W = window.LILI_WARDROBE;
  if (!W) return;

  const defaultState = () => ({
    skin: "light",
    hair: "long",
    hairColor: "#6b3e26",
    eyes: "brown",
    lips: "pink",
    blush: "soft",
    shadow: "pink",
    nails: "pink",
    top: "tee",
    topColor: "#ff6eb4",
    bottom: "skirt",
    bottomColor: "#c56cf0",
    shoes: "sneakers",
    shoeColor: "#ffffff",
    extra: "bow",
    scene: "pink",
  });

  let state = defaultState();
  let history = [];
  let category = "skin";

  const els = {
    doll: document.getElementById("liliDoll"),
    stageFrame: document.getElementById("stageFrame"),
    catTabs: document.getElementById("catTabs"),
    pickerTitle: document.getElementById("pickerTitle"),
    pickerGrid: document.getElementById("pickerGrid"),
    colorRow: document.getElementById("colorRow"),
    colorLabel: document.getElementById("colorLabel"),
    colorSwatches: document.getElementById("colorSwatches"),
    makeupPanel: document.getElementById("makeupPanel"),
    lipSwatches: document.getElementById("lipSwatches"),
    blushSwatches: document.getElementById("blushSwatches"),
    shadowSwatches: document.getElementById("shadowSwatches"),
    nailSwatches: document.getElementById("nailSwatches"),
    toast: document.getElementById("toast"),
  };

  const layers = {
    wings: document.getElementById("layer-wings"),
    hairBack: document.getElementById("layer-hair-back"),
    body: document.getElementById("layer-body"),
    bottom: document.getElementById("layer-bottom"),
    top: document.getElementById("layer-top"),
    shoes: document.getElementById("layer-shoes"),
    makeup: document.getElementById("layer-makeup"),
    hairFront: document.getElementById("layer-hair-front"),
    neck: document.getElementById("layer-neck"),
    faceAcc: document.getElementById("layer-face-acc"),
    headAcc: document.getElementById("layer-head-acc"),
    hand: document.getElementById("layer-hand"),
  };

  const verLabel = "v" + VER;
  document.getElementById("versionBadge").textContent = verLabel;
  document.getElementById("versionFoot").textContent = verLabel;
  document.title = "Lili Makeup " + verLabel;

  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }

  function pushHistory() {
    history.push(JSON.stringify(state));
    if (history.length > 30) history.shift();
  }

  function undo() {
    if (!history.length) return toast("Nothing to undo!");
    state = JSON.parse(history.pop());
    renderAll();
    renderPicker();
    toast("Undone!");
  }

  function getSkin() {
    return W.skin.find((s) => s.id === state.skin)?.color || "#f5c9a8";
  }

  function getEye() {
    return W.eyeColors.find((e) => e.id === state.eyes)?.color || "#5c3d2e";
  }

  function getLip() {
    return W.lipColors.find((l) => l.id === state.lips)?.color || "transparent";
  }

  function getBlush() {
    return W.blushColors.find((b) => b.id === state.blush)?.color || "transparent";
  }

  function getShadow() {
    return W.shadowColors.find((s) => s.id === state.shadow)?.color || "transparent";
  }

  function getNail() {
    return W.nailColors.find((n) => n.id === state.nails)?.color || "transparent";
  }

  function getHairC() {
    const hc = W.hairColors.find((h) => h.color === state.hairColor);
    if (hc?.color === "rainbow") return "url(#rainbowHair)";
    return state.hairColor;
  }

  function renderCharacter() {
    const skin = getSkin();
    const eye = getEye();
    const hairC = getHairC();
    const hairStyle = W.hair.find((h) => h.id === state.hair) || W.hair[0];
    const topItem = W.tops.find((t) => t.id === state.top) || W.tops[0];
    const bottomItem = W.bottoms.find((b) => b.id === state.bottom) || W.bottoms[0];
    const shoeItem = W.shoes.find((s) => s.id === state.shoes) || W.shoes[0];
    const extra = W.extras.find((e) => e.id === state.extra);

    layers.body.innerHTML = W.body(skin, eye, getNail());
    layers.hairBack.innerHTML = hairStyle.back ? hairStyle.back(hairC) : "";
    layers.hairFront.innerHTML = hairStyle.front ? hairStyle.front(hairC) : "";
    layers.bottom.innerHTML = bottomItem.render(state.bottomColor);
    layers.top.innerHTML = topItem.render(state.topColor);
    layers.shoes.innerHTML = shoeItem.render(state.shoeColor);
    layers.makeup.innerHTML = W.makeup(getBlush(), getLip(), getShadow());

    layers.wings.innerHTML = "";
    layers.neck.innerHTML = "";
    layers.faceAcc.innerHTML = "";
    layers.headAcc.innerHTML = "";
    layers.hand.innerHTML = "";

    if (extra && extra.render) {
      const svg = extra.render();
      if (extra.slot === "back") layers.wings.innerHTML = svg;
      else if (extra.slot === "neck") layers.neck.innerHTML = svg;
      else if (extra.slot === "face") layers.faceAcc.innerHTML = svg;
      else if (extra.slot === "head") layers.headAcc.innerHTML = svg;
      else if (extra.slot === "hand") layers.hand.innerHTML = svg;
    }

    const scene = W.scenes.find((s) => s.id === state.scene) || W.scenes[0];
    els.stageFrame.style.background = scene.css;
    els.stageFrame.dataset.scene = state.scene;
  }

  function setState(patch, msg) {
    pushHistory();
    Object.assign(state, patch);
    renderCharacter();
    renderPicker();
    if (msg) toast(msg);
  }

  function renderCatTabs() {
    els.catTabs.innerHTML = "";
    W.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-tab" + (category === cat.id ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.innerHTML = `<span class="cat-tab__icon">${cat.icon}</span>${cat.label}`;
      btn.addEventListener("click", () => {
        category = cat.id;
        renderCatTabs();
        renderPicker();
      });
      els.catTabs.appendChild(btn);
    });
  }

  function makePickBtn(item, isActive, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pick-btn" + (isActive ? " is-active" : "");
    btn.innerHTML = `<span class="pick-btn__icon">${item.icon || "●"}</span>${item.name}`;
    btn.addEventListener("click", onClick);
    return btn;
  }

  function renderColorSwatches(container, colors, current, onPick, showNone) {
    container.innerHTML = "";
    colors.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isNone = c.id === "none" || c.color === "transparent";
      const active = current === c.color || current === c.id;
      btn.className = "swatch" + (isNone ? " swatch--none" : "") + (active ? " is-active" : "");
      if (isNone) {
        btn.textContent = "—";
        btn.title = c.name || "None";
      } else if (c.color === "rainbow") {
        btn.style.background = "linear-gradient(135deg,#ff6eb4,#ffd93d,#5cd85a,#4d96ff,#c56cf0)";
        btn.title = "Rainbow";
      } else {
        btn.style.background = c.color;
      }
      btn.addEventListener("click", () => onPick(c));
      container.appendChild(btn);
    });
  }

  function renderPicker() {
    els.pickerGrid.innerHTML = "";
    els.colorRow.hidden = true;
    els.makeupPanel.hidden = true;
    els.pickerGrid.hidden = false;

    const titles = {
      skin: "Pick your skin tone 👧",
      hair: "Pick a hairstyle 💇",
      eyes: "Pick eye color 👀",
      makeup: "Pick your makeup 💄",
      tops: "Pick a top 👚",
      bottoms: "Pick bottoms 👗",
      shoes: "Pick shoes 👟",
      extras: "Pick an extra ✨",
      scene: "Pick a background 🌈",
    };
    els.pickerTitle.textContent = titles[category] || "Pick something!";

    if (category === "skin") {
      W.skin.forEach((s) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pick-btn pick-btn--skin" + (state.skin === s.id ? " is-active" : "");
        btn.style.background = s.color;
        btn.title = s.name;
        btn.addEventListener("click", () => setState({ skin: s.id }, s.name + " skin!"));
        els.pickerGrid.appendChild(btn);
      });
      return;
    }

    if (category === "hair") {
      W.hair.forEach((h) => {
        els.pickerGrid.appendChild(
          makePickBtn(h, state.hair === h.id, () => setState({ hair: h.id }, h.name + " hair!"))
        );
      });
      els.colorRow.hidden = false;
      els.colorLabel.textContent = "Hair color";
      renderColorSwatches(els.colorSwatches, W.hairColors, state.hairColor, (c) => {
        pushHistory();
        state.hairColor = c.color;
        renderCharacter();
        renderPicker();
        toast("Hair color changed!");
      });
      return;
    }

    if (category === "eyes") {
      W.eyeColors.forEach((e) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pick-btn pick-btn--skin" + (state.eyes === e.id ? " is-active" : "");
        btn.style.background = e.color;
        btn.title = e.id;
        btn.addEventListener("click", () => setState({ eyes: e.id }, "Pretty " + e.id + " eyes!"));
        els.pickerGrid.appendChild(btn);
      });
      return;
    }

    if (category === "makeup") {
      els.pickerGrid.hidden = true;
      els.makeupPanel.hidden = false;
      renderColorSwatches(els.lipSwatches, W.lipColors, state.lips, (c) => {
        pushHistory();
        state.lips = c.id;
        renderCharacter();
        renderPicker();
        toast(c.name + " lips!");
      });
      renderColorSwatches(els.blushSwatches, W.blushColors, state.blush, (c) => {
        pushHistory();
        state.blush = c.id;
        renderCharacter();
        renderPicker();
        toast(c.name + " blush!");
      });
      renderColorSwatches(els.shadowSwatches, W.shadowColors, state.shadow, (c) => {
        pushHistory();
        state.shadow = c.id;
        renderCharacter();
        renderPicker();
        toast(c.name + " eyeshadow!");
      });
      renderColorSwatches(els.nailSwatches, W.nailColors, state.nails, (c) => {
        pushHistory();
        state.nails = c.id;
        renderCharacter();
        renderPicker();
        toast(c.name + " nails!");
      });
      return;
    }

    if (category === "tops") {
      W.tops.forEach((t) => {
        els.pickerGrid.appendChild(
          makePickBtn(t, state.top === t.id, () => setState({ top: t.id }, t.name + "!"))
        );
      });
      els.colorRow.hidden = false;
      els.colorLabel.textContent = "Top color";
      renderColorSwatches(
        els.colorSwatches,
        W.topColors.map((c) => ({ color: c })),
        state.topColor,
        (c) => {
          pushHistory();
          state.topColor = c.color;
          renderCharacter();
          renderPicker();
          toast("Top color changed!");
        }
      );
      return;
    }

    if (category === "bottoms") {
      W.bottoms.forEach((b) => {
        els.pickerGrid.appendChild(
          makePickBtn(b, state.bottom === b.id, () => setState({ bottom: b.id }, b.name + "!"))
        );
      });
      els.colorRow.hidden = false;
      els.colorLabel.textContent = "Bottom color";
      renderColorSwatches(
        els.colorSwatches,
        W.bottomColors.map((c) => ({ color: c })),
        state.bottomColor,
        (c) => {
          pushHistory();
          state.bottomColor = c.color;
          renderCharacter();
          renderPicker();
          toast("Bottom color changed!");
        }
      );
      return;
    }

    if (category === "shoes") {
      W.shoes.forEach((s) => {
        els.pickerGrid.appendChild(
          makePickBtn(s, state.shoes === s.id, () => setState({ shoes: s.id }, s.name + "!"))
        );
      });
      els.colorRow.hidden = false;
      els.colorLabel.textContent = "Shoe color";
      renderColorSwatches(
        els.colorSwatches,
        W.shoeColors.map((c) => ({ color: c })),
        state.shoeColor,
        (c) => {
          pushHistory();
          state.shoeColor = c.color;
          renderCharacter();
          renderPicker();
          toast("Shoe color changed!");
        }
      );
      return;
    }

    if (category === "extras") {
      W.extras.forEach((e) => {
        els.pickerGrid.appendChild(
          makePickBtn(e, state.extra === e.id, () => setState({ extra: e.id }, e.name + "!"))
        );
      });
      return;
    }

    if (category === "scene") {
      W.scenes.forEach((s) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pick-btn" + (state.scene === s.id ? " is-active" : "");
        btn.style.background = s.css;
        btn.innerHTML = `<span class="pick-btn__icon">🖼️</span>${s.name}`;
        btn.addEventListener("click", () => setState({ scene: s.id }, s.name + "!"));
        els.pickerGrid.appendChild(btn);
      });
    }
  }

  function randomize() {
    pushHistory();
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    state.skin = pick(W.skin).id;
    state.hair = pick(W.hair).id;
    state.hairColor = pick(W.hairColors).color;
    state.eyes = pick(W.eyeColors).id;
    state.lips = pick(W.lipColors).id;
    state.blush = pick(W.blushColors).id;
    state.shadow = pick(W.shadowColors).id;
    state.nails = pick(W.nailColors).id;
    state.top = pick(W.tops).id;
    state.topColor = pick(W.topColors);
    state.bottom = pick(W.bottoms).id;
    state.bottomColor = pick(W.bottomColors);
    state.shoes = pick(W.shoes).id;
    state.shoeColor = pick(W.shoeColors);
    state.extra = pick(W.extras).id;
    state.scene = pick(W.scenes).id;
    renderAll();
    toast("Surprise outfit! 🎉");
  }

  function reset() {
    pushHistory();
    state = defaultState();
    renderAll();
    toast("Fresh start! 💗");
  }

  function renderAll() {
    renderCharacter();
    renderPicker();
  }

  async function saveLook() {
    toast("Saving...");
    try {
      const html2canvas = await loadHtml2Canvas();
      const canvas = await html2canvas(els.stageFrame, {
        backgroundColor: "#fff5fc",
        scale: 2,
        useCORS: true,
      });
      const link = document.createElement("a");
      link.download = "lili-look-" + Date.now() + ".png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast("Saved! Check downloads 📸");
    } catch {
      toast("Try a screenshot to save!");
    }
  }

  function loadHtml2Canvas() {
    return new Promise((resolve, reject) => {
      if (window.html2canvas) return resolve(window.html2canvas);
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
      s.onload = () => resolve(window.html2canvas);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  document.getElementById("btnUndo").addEventListener("click", undo);
  document.getElementById("btnReset").addEventListener("click", reset);
  document.getElementById("btnRandom").addEventListener("click", randomize);
  document.getElementById("btnSave").addEventListener("click", saveLook);

  renderCatTabs();
  renderAll();
})();
