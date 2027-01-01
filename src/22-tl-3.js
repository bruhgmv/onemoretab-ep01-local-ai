      /* ---------- SCENE 9 · TIER 3 · 32 GB 6:21–7:58 ---------- */
      showS("#s9", 381.3);
      inUp("#t3head", 381.35, { y: 26, d: 0.55 });
      tl.fromTo("#t3badge", { opacity: 0, scale: 1.2 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }, 384.4);
      tl.fromTo("#g3", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 388.3);
      tl.to(["#g3", "#t3badge"], { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 392.9);
      tl.to("#t3head", { opacity: 0.35, duration: 0.35 }, 392.9);
      tl.fromTo("#moded", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 393.2);
      tl.fromTo("#modee", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 393.6);
      tl.to("#t3pills", { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 399.9);
      tl.to("#t3head", { opacity: 0, duration: 0.3 }, 399.9);

      /* signature MoE diagram: 16 experts, 2 active per token */
      const exps = [];
      for (let i = 0; i < 16; i++) {
        const d = document.createElement("div"); d.className = "exp";
        d.style.left = ((i % 4) * 138) + "px"; d.style.top = (Math.floor(i / 4) * 138) + "px";
        q("#moegrid").appendChild(d); exps.push(d);
      }
      tl.set("#moegrid", { opacity: 1 }, 400.3);
      exps.forEach((d, i) => tl.fromTo(d, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.32, ease: "power3.out" }, 400.3 + i * 0.025));
      inUp("#moeright", 400.6, { y: 18, d: 0.5 });
      const PULSES = [[2, 9], [5, 14], [1, 11], [6, 12], [3, 8], [10, 15], [0, 13], [4, 7], [2, 14], [5, 9], [1, 12], [6, 11]];
      PULSES.forEach((pair, p) => {
        const t = 401.6 + p * 0.86;
        tl.to(exps, { backgroundColor: "#232A36", borderColor: "#323A4A", duration: 0.16 }, t);
        tl.to([exps[pair[0]], exps[pair[1]]], { backgroundColor: "#F6D32D", borderColor: "#F6D32D", duration: 0.16, ease: "power2.out" }, t + 0.05);
      });
      tl.fromTo("#moestamp", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 407.2);
      tl.to(["#moegrid", "#moeright", "#moestamp"], { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 413.1);

      /* 32 GB model matrix */
      tl.fromTo("#t3matrix", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 415.4);
      const M3 = [["#m3r1", 415.7], ["#m3r2", 423.5], ["#m3r3", 434.3], ["#m3r4", 442.3], ["#m3r5", 452.3]];
      M3.forEach(([r, t], i) => {
        tl.to(r, { opacity: 1, duration: 0.3, ease: "power2.out" }, t);
        tl.fromTo(r, { x: -18 }, { x: 0, duration: 0.4, ease: "power3.out" }, t);
        if (i === 1) tl.to(r, { borderLeft: "4px solid #2D6BFF", paddingLeft: "16px", duration: 0.3 }, t + 0.1);
        if (i > 0 && i < 4) tl.to(M3[i - 1][0], { opacity: 0.45, duration: 0.3, ease: "power2.inOut" }, t);
        if (i === 4) tl.to("#t3matrix .m3row", { opacity: 1, duration: 0.35, ease: "power2.out" }, t + 0.15);
      });
      tl.to("#t3matrix", { opacity: 0, y: -24, duration: 0.4, ease: "power2.inOut" }, 456.9);

      /* workflow row */
      showS("#t3work", 457.3);
      ["#wc1", "#wc2", "#wc3"].forEach((s, i) => tl.fromTo(s, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 457.4 + i * 0.35));
      tl.fromTo("#wirepath", { strokeDashoffset: 1740 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 465.3);
      tl.fromTo("#realchip", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, 466.2);
      tl.set(["#w3tabs"], { opacity: 0 }, 471.2);
      ["#bt1", "#bt2", "#bt3"].forEach((s, i) => {
        tl.fromTo(s, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, 471.3 + i * 0.3);
      });
      tl.fromTo("#t3warn", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 471.5);
      tl.to("#wc1", { opacity: 0.35, duration: 0.3 }, 471.5);
      tl.to("#wc2", { opacity: 0.35, duration: 0.3 }, 471.5);
      tl.to("#wc3", { opacity: 0.35, duration: 0.3 }, 471.5);
      tl.to("#realchip", { opacity: 0.35, duration: 0.3 }, 471.5);
      [["#bt1", 472.8], ["#bt2", 474.2], ["#bt3", 475.4]].forEach(([s, t]) => {
        tl.to(s, { opacity: 0, x: 16, duration: 0.32, ease: "power2.inOut" }, t);
      });
      tl.to("#w3head", { flexGrow: 1, duration: 0.5, ease: "power2.inOut" }, 472.8);
      fadeOutS("#s9", 477.7, 0.35);

      /* ---------- SCENE 10 · TIER 4 · 64 GB+ 7:59–9:04 ---------- */
      showS("#s10", 479.3);
      inUp("#t4head", 479.35, { y: 26, d: 0.55 });
      inUp("#t4sub", 480.4, { y: 14, d: 0.45 });
      tl.fromTo("#g4", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 488.3);
      tl.fromTo("#g4zone", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 488.6);
      tl.fromTo("#stamp70", { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.32, ease: "power3.out" }, 489.3);
      tl.fromTo("#m7a", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 495.4);
      growX("#massA", 495.7, 0.7, "power3.out");
      tl.fromTo("#m7b", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 496.5);
      growX("#massB", 496.8, 0.7, "power3.out");
      tl.fromTo("#m7c", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 503.4);
      tl.fromTo("#m7cm", { scaleX: 0 }, { scaleX: 1, transformOrigin: "0 50%", duration: 0.7, ease: "power3.out" }, 503.7);
      tl.to(["#m7a", "#m7b"], { opacity: 0.55, duration: 0.35 }, 503.4);
      /* honest question */
      tl.to(["#g4", "#m7a", "#m7b", "#m7c", "#t4head", "#t4sub"], { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 513.1);
      tl.fromTo("#q64", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 513.3);
      tl.to("#q64u", { width: 760, duration: 0.65, ease: "power2.inOut" }, 514.2);
      tl.to("#q64", { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 519.8);
      /* contrast board */
      tl.fromTo("#conL", { opacity: 0, x: -26, y: 0 }, { opacity: 1, x: 0, y: 0, duration: 0.5, ease: "power3.out" }, 520.3);
      tl.fromTo("#conR", { opacity: 0, x: 26, y: 0 }, { opacity: 1, x: 0, y: 0, duration: 0.5, ease: "power3.out" }, 520.45);
      ["#ci1", "#ci2", "#ci3"].forEach((s, i) => tl.fromTo(s, { opacity: 0, x: 18 }, { opacity: 1, x: 0, duration: 0.38, ease: "power3.out" }, 523.3 + i * 2.9));
      /* what 64 GB buys */
      tl.to("#conR", { opacity: 0.3, duration: 0.4, ease: "power2.inOut" }, 532.2);
      tl.to("#conL", { opacity: 0.18, duration: 0.4, ease: "power2.inOut" }, 532.2);
      ["#vt1", "#vt2", "#vt3", "#vt4"].forEach((s, i) => tl.fromTo(s, { opacity: 0, y: 26, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "power3.out" }, 532.4 + i * 0.55));
      inUp("#vtcap", 536.6, { y: 12 });
      tl.to("#vtiles", { scale: 1 }, { duration: 0.1 }, 536.6);
      fadeOutS("#s10", 543.4, 0.35);

      /* ---------- SCENE 11 · TOOLS 9:04–10:25 ---------- */
      showS("#s11", 544.4);
      inUp("#s9head", 545.6, { y: 18, d: 0.5 });
      tl.fromTo("#lm", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 545.2);
      tl.fromTo("#ol", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 545.45);
      /* LM Studio focus */
      tl.to("#s9head", { opacity: 0, duration: 0.35 }, 555.2);
      tl.to("#ol", { opacity: 0.25, duration: 0.35, ease: "power2.inOut" }, 555.2);
      tl.to("#lm", { scale: 1.05, borderColor: "#F6D32D", transformOrigin: "50% 50%", duration: 0.65, ease: "power2.inOut" }, 555.2);
      blink("#lmcaret", 556.0, 562.3);
      typeTo("#lmsearchtxt", 'qwen3.5', 562.3, 0.085);
      tl.to("#lmsize", { scale: 1.14, borderColor: "#F6D32D", color: "#F6D32D", duration: 0.25, ease: "power2.out" }, 565.2);
      tl.to("#lmsize", { scale: 1, duration: 0.25, ease: "power2.inOut" }, 565.7);
      tl.to("#lmslfill", { width: "82%", duration: 0.55, ease: "power2.inOut" }, 567.2);
      tl.to("#lmslknob", { x: 310, duration: 0.55, ease: "power2.inOut" }, 567.2);
      tl.set("#lmslval", { textContent: "max", color: "#22C55E" }, 567.7);
      tl.fromTo("#lmpdf", { opacity: 0, scale: 0.85, y: 6 }, { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "power3.out" }, 569.2);
      tl.fromTo("#lmport", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 570.3);
      tl.fromTo("#lmlic", { opacity: 0 }, { opacity: 1, duration: 0.35 }, 576.3);
      /* Ollama focus */
      tl.to("#lm", { opacity: 0.25, scale: 1, borderColor: "#323A4A", duration: 0.45, ease: "power2.inOut" }, 582.2);
      tl.to("#ol", { opacity: 1, scale: 1.05, borderColor: "#F6D32D", transformOrigin: "50% 50%", duration: 0.6, ease: "power2.inOut" }, 582.3);
      tl.fromTo("#olbadges", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 582.8);
      blink("#olcaret", 584.0, 588.4);
      typeTo("#oltyped", "ollama run qwen3.5", 588.3, 0.07);
      tl.fromTo("#olout", { opacity: 0 }, { opacity: 1, duration: 0.35 }, 593.6);
      tl.fromTo("#olapi", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 595.3);
      tl.fromTo("#olpills", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 596.3);
      /* ollama ps terminal */
      tl.to(["#lm", "#ol"], { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 600.5);
      tl.fromTo("#term", { opacity: 0, scale: 0.95, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: "power3.out" }, 601.4);
      blink("#pscaret", 601.8, 602.1);
      typeTo("#pstyped", "ollama ps", 601.9, 0.075);
      blink("#pscaret", 602.8, 609.0);
      tl.fromTo("#pstbl", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 607.4);
      tl.fromTo("#rowA", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, 612.2);
      tl.fromTo("#psok", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 613.0);
      
      tl.fromTo("#rowB", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, 617.3);
      tl.to("#rowA", { opacity: 0.55, duration: 0.3 }, 617.3);
      tl.fromTo("#pschips", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 622.3);
      tl.to("#term", { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 624.6);

      /* ---------- SCENE 12 · DECISION RULE 10:25–10:48 [LIGHT] ---------- */
      showS("#s12", 625.5);
      inUp("#s10head", 625.55, { y: 20, d: 0.55 });
      tl.fromTo("#dlocal", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 629.3);
      qa("#dlocal .ditem").forEach((el, i) => tl.fromTo(el, { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.36, ease: "power3.out" }, 629.9 + i * 1.25));
      tl.fromTo("#dcloud", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 636.3);
      qa("#dcloud .ditem").forEach((el, i) => tl.fromTo(el, { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.36, ease: "power3.out" }, 637.0 + i * 1.55));
      fadeOutS("#s12", 647.9, 0.4);

      /* ---------- SCENE 13 · OUTRO 10:48–11:11 [DARK] ---------- */
      showS("#s13", 648.5);
      tl.fromTo("#step1", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 648.6);
      tl.fromTo("#step2", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 651.3);
      tl.fromTo("#step1", { borderColor: "#323A4A" }, { borderColor: "#22C55E", duration: 0.4 }, 652.2);
      tl.fromTo("#nextcard", { opacity: 0, y: 26, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" }, 657.4);
      tl.to(["#step1", "#step2", "#nextcard"], { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 661.2);
      tl.fromTo("#comments", { opacity: 0, y: 30, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" }, 661.4);
      tl.to("#comments", { opacity: 0, y: -20, duration: 0.4, ease: "power2.inOut" }, 667.3);
      tl.fromTo("#endcard", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 667.7);
      tl.to("#endul", { width: 520, duration: 0.8, ease: "power2.inOut" }, 668.4);

      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = tl;
