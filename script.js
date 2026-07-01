(() => {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  const symmetrySlider = document.getElementById("symmetry");
  const symmetryVal = document.getElementById("symmetryVal");
  const brushSlider = document.getElementById("brushSize");
  const brushVal = document.getElementById("brushSizeVal");
  const fadeSlider = document.getElementById("fade");
  const fadeVal = document.getElementById("fadeVal");
  const rainbowCheckbox = document.getElementById("rainbow");
  const clearBtn = document.getElementById("clearBtn");
  const saveBtn = document.getElementById("saveBtn");
  const panel = document.querySelector(".panel");
  const toggleUiBtn = document.getElementById("toggleUi");
  const showUiBtn = document.getElementById("showUi");
  const hint = document.getElementById("hint");

  let width, height, cx, cy;
  let hue = 200;
  let drawing = false;
  let lastPoints = null; // array of {x,y} per symmetry arm, previous position
  let hasDrawnOnce = false;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    cx = width / 2;
    cy = height / 2;
    ctx.fillStyle = "#05050a";
    ctx.fillRect(0, 0, width, height);
  }
  window.addEventListener("resize", resize);
  resize();

  function getSymmetry() {
    return parseInt(symmetrySlider.value, 10);
  }

  function fadeCanvas() {
    const fadeStrength = parseInt(fadeSlider.value, 10) / 1000; // 0.001 - 0.03
    ctx.fillStyle = `rgba(5, 5, 10, ${fadeStrength})`;
    ctx.fillRect(0, 0, width, height);
  }

  function pointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    if (e.touches && e.touches.length) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function drawSegment(from, to, color, size) {
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.shadowBlur = size * 1.5;
    ctx.shadowColor = color;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  }

  function handleMove(rawPoint) {
    const n = getSymmetry();
    const size = parseFloat(brushSlider.value);
    const rainbow = rainbowCheckbox.checked;

    if (rainbow) {
      hue = (hue + 0.6) % 360;
    }
    const color = rainbow
      ? `hsl(${hue}, 90%, 60%)`
      : `hsl(210, 90%, 65%)`;

    // point relative to center
    const rel = { x: rawPoint.x - cx, y: rawPoint.y - cy };
    const baseAngle = Math.atan2(rel.y, rel.x);
    const radius = Math.hypot(rel.x, rel.y);

    if (!lastPoints) {
      lastPoints = new Array(n).fill(null);
    }

    for (let i = 0; i < n; i++) {
      const angle = baseAngle + (i * 2 * Math.PI) / n;
      const pt = {
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
      };
      // mirrored arm for extra kaleidoscope richness
      const mirrorAngle = -baseAngle + (i * 2 * Math.PI) / n;
      const mirrorPt = {
        x: cx + Math.cos(mirrorAngle) * radius,
        y: cy + Math.sin(mirrorAngle) * radius,
      };

      if (lastPoints[i]) {
        drawSegment(lastPoints[i].main, pt, color, size);
        drawSegment(lastPoints[i].mirror, mirrorPt, color, size);
      }
      lastPoints[i] = { main: pt, mirror: mirrorPt };
    }

    if (!hasDrawnOnce) {
      hasDrawnOnce = true;
      hint.classList.add("faded");
    }
  }

  function startDraw(e) {
    e.preventDefault();
    drawing = true;
    lastPoints = null;
    handleMove(pointerPos(e));
  }

  function moveDraw(e) {
    if (!drawing) return;
    e.preventDefault();
    handleMove(pointerPos(e));
  }

  function endDraw() {
    drawing = false;
    lastPoints = null;
  }

  canvas.addEventListener("mousedown", startDraw);
  canvas.addEventListener("mousemove", moveDraw);
  window.addEventListener("mouseup", endDraw);

  canvas.addEventListener("touchstart", startDraw, { passive: false });
  canvas.addEventListener("touchmove", moveDraw, { passive: false });
  window.addEventListener("touchend", endDraw);

  function animate() {
    fadeCanvas();
    requestAnimationFrame(animate);
  }
  animate();

  symmetrySlider.addEventListener("input", () => {
    symmetryVal.textContent = symmetrySlider.value;
  });
  brushSlider.addEventListener("input", () => {
    brushVal.textContent = brushSlider.value;
  });
  fadeSlider.addEventListener("input", () => {
    fadeVal.textContent = fadeSlider.value;
  });

  clearBtn.addEventListener("click", () => {
    ctx.fillStyle = "#05050a";
    ctx.fillRect(0, 0, width, height);
  });

  saveBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `doodle-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  function hideUi() {
    panel.classList.add("hidden");
    showUiBtn.classList.add("visible");
  }
  function showUi() {
    panel.classList.remove("hidden");
    showUiBtn.classList.remove("visible");
  }
  toggleUiBtn.addEventListener("click", hideUi);
  showUiBtn.addEventListener("click", showUi);
  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "h") {
      if (panel.classList.contains("hidden")) showUi();
      else hideUi();
    }
  });
})();
