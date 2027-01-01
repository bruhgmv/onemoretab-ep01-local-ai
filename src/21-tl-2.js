      /* ---------- SCENE 5 · THREE BUCKETS 1:10–2:42 [LIGHT] ---------- */
      showS("#s5", 70.2);
      inUp("#s5top", 70.25, { y: 16, d: 0.5 });
      ["#b1", "#b2", "#b3"].forEach((s, i) => tl.fromTo(s, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 70.4 + i * 0.12));

      /* bucket 1 focus */
      tl.to(["#b2", "#b3"], { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 74.2);
      tl.set("#b1", { zIndex: 6, opacity: 1 }, 74.2);
      slideTo("#b1", 74.2, { x: -40, width: 800 }, 0.6);
      tl.fromTo("#q4chip", { opacity: 0, y: -12, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out" }, 79.2);
      inUp("#q4vis", 79.55, { y: 12, d: 0.45 });
      tl.fromTo("#mostint", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 86.2);
      tl.fromTo("#trapflag", { opacity: 0, scale: 1.5, rotation: -14 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.28, ease: "power3.out" }, 91.2);
      inUp("#eq", 93.15, { y: 14, d: 0.4 });
      tl.fromTo("#eqsl", { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out", transformOrigin: "0 50%" }, 93.6);
      tl.to("#eq", { opacity: 0, duration: 0.3, ease: "power2.inOut" }, 96.15);
      tl.set("#bitswrap", { opacity: 1 }, 96.35);
      tl.set("#b1", { opacity: 0.8 }, 96.3);
      const BIT_H = [130, 130, 260, 130, 195, 130, 260, 130];
      BIT_H.forEach((h, i) => tl.to(`#bitsbars .bitbar:nth-child(${i + 1}) i`, { height: h, duration: 0.45, ease: "power3.out" }, 96.45 + i * 0.05));
      tl.fromTo("#avgline", { opacity: 0, scaleX: 0, transformOrigin: "0 50%" }, { opacity: 1, scaleX: 1, duration: 0.55, ease: "power2.inOut" }, 102.2);
      tl.fromTo("#avglab", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, 102.55);
      inUp("#thumb", 107.2, { y: 18, d: 0.45 });

      /* bucket 2 focus */
      tl.to(["#eq", "#bitswrap", "#thumb"], { opacity: 0, duration: 0.3, ease: "power2.inOut" }, 115.0);
      slideTo("#b1", 115.2, { x: 0, width: 620, opacity: 0.35 }, 0.6);
      tl.set("#b1", { zIndex: 1 }, 115.2);
      tl.set("#b2", { zIndex: 7 }, 115.2);
      tl.set("#b3", { opacity: 1 }, 115.2);
      tl.to("#b2", { opacity: 1, borderColor: "#F6D32D", boxShadow: "0 0 0 3px rgba(246,211,45,.55)", duration: 0.35 }, 115.2);
      tl.to("#b2 .bt", { color: "#B48A00", duration: 0.35 }, 115.2);
      tl.to("#kvfill", { height: 150, duration: 0.5, ease: "power2.inOut" }, 122.2);
      tl.fromTo("#kvlab", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 122.4);
      tl.set(["#kvghost", "#kvghostlab"], { opacity: 1 }, 122.9);
      tl.to("#kvlab", { opacity: 0, duration: 0.25 }, 128.9);
      tl.fromTo("#pdfchip", { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, 128.3);
      tl.set("#kvtok", { opacity: 1, textContent: "32K tokens" }, 129.2);
      tl.to("#kvfill", { height: 215, duration: 0.5, ease: "power2.inOut" }, 129.4);
      tl.set("#kvtok", { textContent: "64K tokens" }, 131.3);
      tl.to("#kvfill", { height: 300, duration: 0.5, ease: "power2.inOut" }, 131.4);
      tl.set("#kvtok", { textContent: "128K tokens" }, 133.3);
      tl.to("#kvfill", { height: 445, duration: 0.55, ease: "power2.inOut" }, 133.4);
      tl.fromTo("#kvrim", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 137.2);
      tl.to("#kvrim", { opacity: 0.45, duration: 0.4 }, 137.9);
      tl.to("#b2", { boxShadow: "0 0 0 0 rgba(246,211,45,0)", duration: 0.4 }, 137.6);

      /* bucket 3 focus */
      dimTo(["#b1", "#b2"], 144.2, 0.4, 0.35);
      tl.set("#b3", { zIndex: 8 }, 144.2);
      tl.to("#b3", { opacity: 1, borderColor: "#F6D32D", boxShadow: "0 0 0 3px rgba(246,211,45,.55)", duration: 0.35 }, 144.2);
      tl.to("#b3 .bt", { color: "#B48A00", duration: 0.35 }, 144.2);
      ["#osc1", "#osc2", "#osc3"].forEach((s, i) => tl.fromTo(s, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, 146.2 + i * 2.0));

      /* merge → budget bar */
      tl.to(["#b1", "#b2", "#b3"], { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 152.15);
      tl.set("#budget", { opacity: 1 }, 152.6);
      tl.set("#bseg1", { transformOrigin: "0 50%" }, 152.6);
      growX("#bseg1", 152.7, 0.55);
      growX("#bseg2", 153.0, 0.45);
      growX("#bseg3", 153.2, 0.45);
      tl.set("#not95", { opacity: 1 }, 156.5);
      tl.fromTo("#not95 .tag", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }, 156.5);
      growX("#not95x", 157.0, 0.3, "power2.out");
      tl.to(["#s5top", "#budget"], { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 161.7);
      fadeOutS("#s5", 161.8, 0.3);

      /* ---------- SCENE 6 · VRAM vs UNIFIED 2:42–3:50 ---------- */
      showS("#s6", 162.4);
      inUp("#s6headL", 162.5, { y: -18, d: 0.5 });
      inUp("#s6headR", 162.5, { y: -18, d: 0.5 });
      tl.fromTo("#divider", { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.6, ease: "power2.inOut" }, 162.6);
      /* left dedicated */
      tl.fromTo("#left", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 163.0);
      dimTo("#right", 170.2, 0.3, 0.35);
      tl.fromTo("#leftcap", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 170.2);
      tl.fromTo("#vramBox", { opacity: 0, scale: 0.96, borderColor: "#22C55E" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, 170.5);
      tl.fromTo("#ramBox", { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, 170.9);
      tl.fromTo("#vramNum", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 179.2);
      tl.fromTo("#ramNum", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 179.5);
      tl.fromTo("#ceiling", { opacity: 0, scaleX: 0, transformOrigin: "0 50%" }, { opacity: 1, scaleX: 1, duration: 0.55, ease: "power2.inOut" }, 181.0);
      tl.fromTo("#ceillab", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, 181.2);
      /* spill */
      tl.set(["#pcie", "#pcielab"], { opacity: 1 }, 186.2);
      tl.fromTo("#pcie", { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.4, ease: "power2.inOut" }, 186.2);
      ["#mblk1", "#mblk4", "#mblk2", "#mblk3"].forEach((s, i) => tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" }, 185.6 + i * 0.08));
      tl.set("#mblk3", { x: 0, y: 0 }, 186.4);
      tl.set("#mblk4", { x: 0, y: 0 }, 186.4);
      tl.to("#mblk4", { x: 150, y: -96, duration: 0.35, ease: "power1.out" }, 186.55);
      tl.to("#mblk4", { x: 470, y: 20, duration: 0.45, ease: "power1.in" }, 186.9);
      tl.to("#mblk3", { x: 150, y: -96, duration: 0.35, ease: "power1.out" }, 187.15);
      tl.to("#mblk3", { x: 470, y: 20, duration: 0.45, ease: "power1.in" }, 187.5);
      tl.fromTo("#pdot", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 194.2);
      tl.fromTo("#pdot", { x: 0 }, { x: 58, duration: 0.5, ease: "power1.inOut", yoyo: true, repeat: 7, immediateRender: false }, 194.3);
      tl.fromTo("#spdlab", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 194.2);
      tl.set("#spdcurve", { opacity: 1 }, 194.2);
      tl.fromTo("#spdpath", { strokeDashoffset: 520 }, { strokeDashoffset: 0, duration: 0.75, ease: "power2.inOut" }, 194.35);
      /* right unified */
      dimTo("#left", 201.2, 0.25, 0.35);
      tl.set("#right", { zIndex: 5 }, 201.2);
      tl.to("#right", { opacity: 1, duration: 0.35 }, 201.2);
      tl.fromTo("#rightcap", { opacity: 0 }, { opacity: 1, duration: 0.35 }, 201.3);
      tl.fromTo("#unibox", { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, 201.4);
      tl.fromTo(["#coreCpu", "#coreGpu"], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", stagger: 0.12 }, 201.8);
      tl.fromTo("#memchips", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 202.1);
      tl.fromTo("#zerobadge", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 205.6);
      tl.fromTo("#capnum", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 211.5);
      tl.fromTo("#unibox", { scale: 1 }, { scale: 1.04, duration: 3.2, ease: "power2.inOut", immediateRender: false }, 211.3);
      tl.fromTo("#reserved", { opacity: 0, scaleX: 0, transformOrigin: "100% 50%" }, { opacity: 1, scaleX: 1, duration: 0.55, ease: "power2.inOut" }, 219.2);
      tl.fromTo("#notfull", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 219.6);
      fadeOutS("#s6", 229.8, 0.35);

      /* ---------- SCENE 6B · CHEAT SHEET 3:50–4:03 ---------- */
      showS("#s6b", 230.2);
      inUp("#cheat", 230.3, { y: 26, scale: 0.97, d: 0.55 });
      tl.to("#crow1", { opacity: 1, borderColor: "#F6D32D", duration: 0.3, ease: "power2.out" }, 235.2);
      tl.set("#crow1 .who", { color: "#F4F6F9" }, 235.2);
      tl.set("#crow1 .what", { color: "#F6D32D" }, 235.2);
      tl.set("#crow1 .arrow", { color: "#F6D32D" }, 235.2);
      tl.to("#crow2", { opacity: 1, borderColor: "#F6D32D", duration: 0.3, ease: "power2.out" }, 238.2);
      tl.set("#crow2 .who", { color: "#F4F6F9" }, 238.2);
      tl.set("#crow2 .what", { color: "#F6D32D" }, 238.2);
      tl.set("#crow2 .arrow", { color: "#F6D32D" }, 238.2);
      fadeOutS("#s6b", 242.5, 0.3);

      /* ---------- SCENE 7 · TIER 1 · 8 GB 4:03–5:09 ---------- */
      showS("#s7", 243.3);
      inUp("#t1head", 243.35, { y: 26, d: 0.55 });
      tl.fromTo("#g1", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 249.2);
      tl.fromTo("#g1zone", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 249.5);
      tl.fromTo(["#t1ghostA", "#t1ghostB"], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", stagger: 0.14 }, 253.2);
      tl.to(["#t1ghostA", "#t1ghostB"], { opacity: 0.25, duration: 0.4 }, 256.4);
      tl.fromTo("#t1small", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, 256.6);
      /* model cards */
      inUp("#mc1", 263.2, { y: 28, d: 0.5 });
      growX("#mc1 .mcbar", 263.5, 0.6, "power3.out");
      inUp("#mc2", 270.2, { y: 28, d: 0.5 });
      growX("#mc2 .mcbar", 270.5, 0.6, "power3.out");
      inUp("#mc3", 274.3, { y: 28, d: 0.5 });
      growX("#mc3 .mcbar", 274.6, 0.6, "power3.out");
      tl.to("#g1", { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 263.0);
      tl.to(["#t1ghostA", "#t1ghostB", "#t1small"], { opacity: 0.22, duration: 0.4, ease: "power2.inOut" }, 274.4);
      /* good / bad */
      tl.to(["#mc1", "#mc2", "#mc3"], { opacity: 0, x: -40, duration: 0.4, ease: "power2.inOut" }, 283.1);
      tl.to(["#g1", "#t1ghostA", "#t1ghostB", "#t1small"], { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 283.1);
      tl.to("#t1head", { opacity: 0.35, duration: 0.35 }, 283.2);
      tl.set("#gfbad", { opacity: 1 }, 283.3);
      inUp("#gfbad .glw", 283.3, { y: 14 });
      const GITEMS = ["Offline drafting", "Rewriting emails", "Short note summaries", "Basic translation", "Simple lookups"];
      GITEMS.forEach((_, i) => tl.fromTo(`#gfbad .gitem:nth-of-type(${i + 2})`, { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, 283.8 + i * 1.5));
      tl.set("#gfbad2", { opacity: 1 }, 295.2);
      inUp("#gfbad2 .glw", 295.2, { y: 14 });
      [1, 2, 3].forEach((n, i) => tl.fromTo(`#gfbad2 .gitem:nth-of-type(${n + 1})`, { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, 296.0 + i * 1.9));
      inUp("#gbadcap", 301.6, { y: 12 });
      /* punchline */
      tl.to(["#gfbad", "#gfbad2", "#gbadcap"], { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 304.7);
      tl.set("#t1head", { opacity: 0, duration: 0.3 }, 304.9);
      tl.set("#g1", { opacity: 0, duration: 0.3 }, 304.9);
      tl.fromTo("#punch", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 305.2);
      tl.to("#punch .b", { opacity: 0.4, duration: 1.2, ease: "power1.out" }, 306.6);
      fadeOutS("#s7", 309.5, 0.3);

      /* ---------- SCENE 8 · TIER 2 · 16 GB 5:10–6:20 ---------- */
      showS("#s8", 310.3);
      inUp("#t2head", 310.35, { y: 26, d: 0.55 });
      inUp("#t2badge", 313.4, { y: 14, d: 0.45 });
      tl.fromTo("#g2", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 320.3);
      tl.to(["#g2", "#t2badge"], { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 328.7);
      tl.to("#t2head", { opacity: 0.35, duration: 0.35 }, 328.9);
      tl.fromTo("#t2table", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 329.3);
      const ROWS = [["#tr1", 329.6], ["#tr2", 336.4], ["#tr3", 343.5], ["#tr4", 350.4]];
      ROWS.forEach(([r, t], i) => {
        tl.to(r, { opacity: 1, duration: 0.32, ease: "power2.out" }, t);
        tl.fromTo(r, { x: -20 }, { x: 0, duration: 0.4, ease: "power3.out" }, t);
        if (i > 0) tl.to(ROWS[i - 1][0], { opacity: 0.45, duration: 0.3, ease: "power2.inOut" }, t);
        if (i === 3) tl.to(["#tr4"], { borderColor: "rgba(246,211,45,.5)", boxShadow: "0 0 0 1px rgba(246,211,45,.35)", borderRadius: "10px", duration: 0.35 }, t + 0.1);
      });
      tl.fromTo("#t2table", { scale: 1 }, { scale: 1.015, duration: 9.6, ease: "power1.inOut", immediateRender: false }, 350.3);
      /* daily use chips */
      tl.to("#t2table", { y: -150, opacity: 0.32, scale: 0.94, duration: 0.5, ease: "power2.inOut" }, 360.1);
      ["#t2chip1"].forEach(() => {});
      qa("#t2chips .t2chip").forEach((el, i) => tl.fromTo(el, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 360.4 + i * 1.1));
      /* context slider card */
      tl.to(["#t2chips", "#t2table", "#t2head"], { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 367.9);
      tl.fromTo("#ctxcard", { opacity: 0, y: 30, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" }, 368.3);
      tl.set("#ctxval", { textContent: "8K" }, 368.3);
      tl.to("#ctxfill", { scaleX: 0.06, duration: 0.55, ease: "power2.inOut" }, 369.0);
      tl.to("#ctxknob", { x: 54, duration: 0.55, ease: "power2.inOut" }, 369.0);
      /* crank up: slider drags right to 64K */
      tl.set("#fanwrap", { opacity: 1 }, 370.6);
      tl.set("#ctxval", { textContent: "16K" }, 371.4);
      tl.to("#ctxfill", { scaleX: 0.24, backgroundColor: "#F6D32D", duration: 0.5, ease: "power2.inOut" }, 371.4);
      tl.to("#ctxknob", { x: 215, duration: 0.5, ease: "power2.inOut" }, 371.4);
      tl.set("#ctxval", { textContent: "32K" }, 372.2);
      tl.to("#ctxfill", { scaleX: 0.44, backgroundColor: "#EF4444", duration: 0.5, ease: "power2.inOut" }, 372.2);
      tl.to("#ctxknob", { x: 394, duration: 0.5, ease: "power2.inOut" }, 372.2);
      tl.set("#ctxval", { textContent: "64K" }, 373.0);
      tl.to("#ctxfill", { scaleX: 0.62, duration: 0.5, ease: "power2.inOut" }, 373.0);
      tl.to("#ctxknob", { x: 555, duration: 0.5, ease: "power2.inOut" }, 373.0);
      tl.to("#fan", { rotation: 720, duration: 2.2, ease: "power1.in" }, 371.2);
      tl.set("#fanlab", { textContent: "fan: spinning" }, 372.4);
      tl.to("#fanlab", { color: "#EF4444", duration: 0.3 }, 372.4);
      tl.to("#ctxval", { color: "#EF4444", duration: 0.3 }, 372.4);
      /* pull back + toggle */
      tl.set("#ctxval", { textContent: "16K" }, 374.3);
      tl.to("#ctxval", { color: "#22C55E", duration: 0.3 }, 374.3);
      tl.to("#ctxfill", { scaleX: 0.24, backgroundColor: "#22C55E", duration: 0.55, ease: "power2.inOut" }, 374.3);
      tl.to("#ctxknob", { x: 215, duration: 0.55, ease: "power2.inOut" }, 374.3);
      tl.to("#fan", { rotation: 0, duration: 0.4, ease: "power2.out" }, 374.3);
      tl.set("#fanlab", { textContent: "fan: calm" }, 374.6);
      tl.to("#fanlab", { color: "#9AA4B5", duration: 0.3 }, 374.6);
      tl.to("#qkvtog", { backgroundColor: "#22C55E", duration: 0.25 }, 374.8);
      tl.to("#qkvdot", { x: 40, backgroundColor: "#FFFFFF", duration: 0.25, ease: "power2.inOut" }, 374.8);
      tl.set("#qkvstate", { textContent: "ON", color: "#22C55E" }, 374.85);
      fadeOutS("#s8", 379.6, 0.3);
