      /* ===================== CHROME + CH1–CH2 (0:00–2:42) ===================== */
      const tl = gsap.timeline({ paused: true });
      const q = (s) => document.querySelector(s);
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const showS = (id, t) => { tl.set(id, { opacity: 1 }, t); };
      const fadeOutS = (id, t, d = 0.3) => { tl.to(id, { opacity: 0, duration: d, ease: "power2.inOut" }, t); };
      const inUp = (sel, t, o = {}) => tl.fromTo(sel, { opacity: 0, y: o.y ?? 24, x: o.x ?? 0, scale: o.scale ?? 1 }, { opacity: 1, y: 0, x: 0, scale: o.scale ?? 1, duration: o.d ?? 0.5, ease: o.ease ?? "power3.out" }, t);
      const slideTo = (sel, t, props, d = 0.6) => tl.to(sel, { ...props, duration: d, ease: "power2.inOut" }, t);
      const growX = (sel, t, d = 0.5, ease = "power3.out") => tl.fromTo(sel, { scaleX: 0 }, { scaleX: 1, duration: d, ease, immediateRender: true }, t);
      const dimTo = (sel, t, v = 0.35, d = 0.3) => tl.to(sel, { opacity: v, duration: d, ease: "power2.inOut" }, t);
      const typeTo = (sel, text, t, per = 0.055) => { for (let i = 0; i <= text.length; i++) tl.set(sel, { textContent: text.slice(0, i) }, t + i * per); };
      const blink = (sel, t0, t1, on = 0.45, off = 0.45) => { for (let t = t0; t < t1; t += on + off) { tl.set(sel, { opacity: 1 }, t); tl.set(sel, { opacity: 0 }, t + on); } };

      tl.set("#vig", { opacity: 0.8 }, 0);
      /* brand mark */
      tl.set("#brandmark", { opacity: 0.55 }, 0.5);
      tl.set("#brandmark", { opacity: 0 }, 52.1);
      tl.set("#brandmark", { opacity: 0.55 }, 162.2);
      tl.set("#brandmark", { opacity: 0 }, 625.2);
      tl.set("#brandmark", { opacity: 0.55 }, 648.6);
      tl.set("#brandmark", { opacity: 0 }, 662.0);

      /* paper canvas windows: 0:52–2:42 and 10:25–10:48 */
      tl.set(["#paperbg", "#dots-light"], { opacity: 1 }, 52.25);
      tl.set("#vig", { opacity: 0 }, 52.25);
      tl.set(["#paperbg", "#dots-light"], { opacity: 0 }, 162.15);
      tl.set("#vig", { opacity: 0.8 }, 162.15);
      tl.set(["#paperbg", "#dots-light"], { opacity: 1 }, 625.35);
      tl.set("#vig", { opacity: 0 }, 625.35);
      tl.set(["#paperbg", "#dots-light"], { opacity: 0 }, 648.45);
      tl.set("#vig", { opacity: 0.8 }, 648.45);

      /* persistent 4-tier tab bar 4:03–9:04 */
      tl.set("#tabwrap", { opacity: 1, y: -120 }, 243.2);
      tl.to("#tabwrap", { y: 0, duration: 0.55, ease: "power3.out" }, 243.2);
      tl.to("#tabwrap", { y: -120, opacity: 0, duration: 0.45, ease: "power2.in" }, 544.1);
      tl.to("#tabknob", { x: 198.5, duration: 0.5, ease: "power2.inOut" }, 310.25);
      tl.set("#kl0", { opacity: 0 }, 310.25); tl.set("#kl1", { opacity: 1 }, 310.25);
      tl.to("#tabknob", { x: 397, duration: 0.5, ease: "power2.inOut" }, 381.25);
      tl.set("#kl1", { opacity: 0 }, 381.25); tl.set("#kl2", { opacity: 1 }, 381.25);
      tl.to("#tabknob", { x: 595.5, duration: 0.5, ease: "power2.inOut" }, 479.25);
      tl.set("#kl2", { opacity: 0 }, 479.25); tl.set("#kl3", { opacity: 1 }, 479.25);

      /* ---------- SCENE 1 · HOOK 0:00–0:19 ---------- */
      showS("#s1", 0);
      inUp("#s1card", 0.05, { y: 24, d: 0.5 });
      inUp("#s1receipt", 1.15, { y: 24, d: 0.45 });
      growX("#s1strike", 2.1, 0.4, "power2.inOut");
      slideTo("#s1receipt", 3.0, { x: -70, opacity: 0.4 }, 0.55);
      inUp("#s1tab", 3.2, { scale: 0.94, y: 18, d: 0.55 });
      tl.fromTo("#s1lid", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.inOut" }, 5.8);
      tl.fromTo("#s1deck", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 6.1);
      tl.fromTo("#s1check", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, 7.4);
      tl.fromTo("#s1dl", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 9.1);
      growX("#s1dlfill", 9.3, 2.6, "power1.inOut");
      tl.fromTo("#s1offline", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, 12.2);
      tl.fromTo("#s1msg2 .tybar:nth-child(1)", { scaleX: 0.2 }, { scaleX: 1, transformOrigin: "0 50%", duration: 0.5, ease: "power2.out" }, 12.7);
      tl.fromTo("#s1msg2 .tybar:nth-child(2)", { scaleX: 0.2 }, { scaleX: 1, transformOrigin: "0 50%", duration: 0.6, ease: "power2.out" }, 13.1);
      inUp("#s1pill1", 14.2, { scale: 0.9, y: 12, d: 0.4 });
      inUp("#s1pill2", 16.1, { scale: 0.9, y: 12, d: 0.4 });
      tl.fromTo("#s1ring", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.inOut" }, 16.5);
      tl.fromTo("#s1grp", { scale: 1 }, { scale: 1.02, duration: 3.2, ease: "power2.inOut", immediateRender: false }, 15.8);
      tl.to("#s1grp", { opacity: 0, duration: 0.45, ease: "power2.inOut" }, 18.5);
      fadeOutS("#s1", 18.85, 0.2);

      /* ---------- SCENE 2 · THE CATCH 0:19–0:38 ---------- */
      showS("#s2", 19.1);
      tl.fromTo("#catchbar", { opacity: 1, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 0.55, ease: "power3.out" }, 19.2);
      tl.fromTo("#catchsub", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 19.7);
      tl.to("#catchbar", { scaleX: 0, transformOrigin: "100% 50%", duration: 0.45, ease: "power2.inOut" }, 21.95);
      slideTo("#catchsub", 21.95, { opacity: 0, y: -10 }, 0.3);
      tl.set("#snappy", { opacity: 1 }, 22.25);
      inUp("#snappy", 22.3, { x: -30, y: 0, d: 0.5 });
      growX("#snfill", 22.4, 4.4, "power1.out");
      for (let i = 0; i < 14; i++) {
        const d = document.createElement("i"); d.id = "sndot" + i; d.style.left = (8 + i * 56) + "px"; q("#sndots").appendChild(d);
        tl.fromTo(d, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out" }, 22.6 + i * 0.28);
      }
      tl.fromTo("#paint", { opacity: 0, x: 30, y: 0 }, { opacity: 1, x: 0, y: 0, duration: 0.5, ease: "power3.out" }, 24.6);
      tl.fromTo("#paintcur", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 25.0);
      for (let i = 0; i <= 24; i++) {
        const w = 4 + i * 2.4;
        tl.set("#paintfill", { width: w + "px" }, 25.0 + i * 0.083);
        tl.set("#paintcur", { x: w }, 25.0 + i * 0.083);
      }
      tl.to(["#snappy", "#paint"], { opacity: 0, scale: 0.96, duration: 0.35, ease: "power2.inOut" }, 27.2);
      inUp("#spec", 27.45, { y: 26, scale: 0.97, d: 0.55 });
      tl.set(".specrow", { opacity: 0.35 }, 27.45);
      tl.to("#fmemrow", { opacity: 1, borderColor: "#F6D32D", duration: 0.28, ease: "power2.out" }, 29.2);
      tl.set("#memnums", { opacity: 1 }, 29.35);
      tl.set("#mem100", { opacity: 1 }, 33.2);
      tl.fromTo("#ms1", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, 33.3);
      tl.fromTo("#ms2", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, 33.8);
      tl.fromTo("#ms3", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, 34.4);
      tl.set("#promptline", { opacity: 1 }, 35.4);
      blink("#promptcur", 35.4, 38.4);
      tl.fromTo("#spec", { scale: 1 }, { scale: 1.04, duration: 4.2, ease: "power2.inOut", immediateRender: false }, 29.3);
      tl.to("#spec", { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 37.4);
      fadeOutS("#s2", 37.6, 0.2);

      /* ---------- SCENE 3 · FOUR TIERS 0:38–0:52 ---------- */
      showS("#s3", 38.0);
      inUp("#s3head", 38.0, { y: 18 });
      ["#tc1", "#tc2", "#tc3", "#tc4"].forEach((s, i) => { tl.set(s, { opacity: 1 }, 38.15 + i * 0.14); inUp(s, 38.15 + i * 0.14, { y: 30, d: 0.5 }); });
      ["#tc1 .tn", "#tc2 .tn", "#tc3 .tn", "#tc4 .tn"].forEach((s, i) => {
        tl.fromTo(s, { opacity: 0, scale: 1.18 }, { opacity: 1, scale: 1, duration: 0.26, ease: "power3.out" }, 42.0 + i * 0.18);
      });
      [".tcard:nth-child(1) .tpill"].forEach(() => {});
      ["#tc1 .tpill", "#tc2 .tpill", "#tc3 .tpill", "#tc4 .tpill"].forEach((s, i) => {
        tl.fromTo(s, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.34, ease: "power3.out" }, 45.0 + i * 0.22);
      });
      slideTo("#tiergrid", 48.4, { x: -84, scale: 0.86, transformOrigin: "0 50%" }, 0.7);
      inUp("#cloudtab", 48.5, { x: 40, y: 24, d: 0.55 });
      tl.to("#s3", { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 51.5);

      /* ---------- SCENE 4 · THE 5 GB MISTAKE 0:52–1:10 [LIGHT] ---------- */
      showS("#s4", 52.4);
      inUp("#s4head", 52.5, { y: 20, d: 0.55 });
      inUp("#ram8lab", 57.6, { y: 12 });
      tl.fromTo("#ram8", { opacity: 0, scaleX: 0.5, transformOrigin: "0 50%" }, { opacity: 1, scaleX: 1, duration: 0.5, ease: "power3.out" }, 58.0);
      tl.fromTo("#blkModel", { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 58.35);
      tl.fromTo("#fitTag", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }, 62.2);
      tl.fromTo("#blkKV", { opacity: 0, x: 260 }, { opacity: 1, x: 0, duration: 0.28, ease: "power3.out" }, 65.4);
      tl.fromTo("#blkOS", { opacity: 0, x: 340 }, { opacity: 1, x: 0, duration: 0.28, ease: "power3.out" }, 65.62);
      tl.fromTo("#oomzone", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 65.85);
      tl.to("#oomzone", { opacity: 0.5, duration: 0.18, yoyo: true, repeat: 5, ease: "power1.inOut" }, 66.1);
      tl.to("#fitTag", { opacity: 0, duration: 0.15 }, 65.85);
      tl.set("#oomTag", { opacity: 1 }, 65.95);
      inUp("#s4cap", 66.4, { y: 14 });
      fadeOutS("#s4", 69.75, 0.35);
