(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const CX = 100;
  const CY = 100;

  // Build 60 minute ticks around the face.
  function buildTicks() {
    const group = document.getElementById("ticks");
    for (let i = 0; i < 60; i++) {
      const isMajor = i % 5 === 0;
      const angleRad = (i * 6 - 90) * (Math.PI / 180);
      const outerR = 92;
      const innerR = isMajor ? 82 : 86;

      const x1 = CX + Math.cos(angleRad) * innerR;
      const y1 = CY + Math.sin(angleRad) * innerR;
      const x2 = CX + Math.cos(angleRad) * outerR;
      const y2 = CY + Math.sin(angleRad) * outerR;

      const line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("class", "tick" + (isMajor ? " major" : ""));
      line.setAttribute("x1", x1.toFixed(2));
      line.setAttribute("y1", y1.toFixed(2));
      line.setAttribute("x2", x2.toFixed(2));
      line.setAttribute("y2", y2.toFixed(2));
      group.appendChild(line);
    }
  }

  // Place the 12 hour numerals.
  function buildNumerals() {
    const group = document.getElementById("numerals");
    const radius = 72;
    for (let n = 1; n <= 12; n++) {
      const angleRad = (n * 30 - 90) * (Math.PI / 180);
      const x = CX + Math.cos(angleRad) * radius;
      const y = CY + Math.sin(angleRad) * radius;

      const text = document.createElementNS(SVG_NS, "text");
      text.setAttribute("class", "numeral");
      text.setAttribute("x", x.toFixed(2));
      text.setAttribute("y", y.toFixed(2));
      text.textContent = String(n);
      group.appendChild(text);
    }
  }

  // Update hand rotations from the current time.
  function tick() {
    const now = new Date();
    const ms = now.getMilliseconds();
    const s = now.getSeconds() + ms / 1000;
    const m = now.getMinutes() + s / 60;
    const h = (now.getHours() % 12) + m / 60;

    const secondAngle = s * 6;
    const minuteAngle = m * 6;
    const hourAngle = h * 30;

    setRotation("second", secondAngle);
    setRotation("minute", minuteAngle);
    setRotation("hour", hourAngle);

    requestAnimationFrame(tick);
  }

  function setRotation(id, angle) {
    const el = document.getElementById(id);
    el.setAttribute("transform", `rotate(${angle.toFixed(3)} ${CX} ${CY})`);
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildTicks();
    buildNumerals();
    tick();
  });
})();
