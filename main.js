/* Kamal Abbasi portfolio — data, timeline, 3D hero scene, interactions */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- data (resume-verified only) ---------------- */
  var ROLES = [
    {
      role: "Lead Generation Specialist", co: "East River Digital", loc: "Karachi, Pakistan",
      date: "May 2026 — Present", now: true, logo: "assets/companies/eastriver.png",
      about: "Digital marketing agency serving clients in Pakistan, KSA, UAE, Europe and the United States.",
      points: [
        "Source and qualify prospects across Bark, Upwork, Twine, LinkedIn and Facebook for the agency's five markets.",
        "Build and maintain prospect databases through data scraping and manual research, verifying decision-maker names, titles and contact details before handoff.",
        "Run outbound email and LinkedIn outreach sequences, managing replies through to qualified-lead stage.",
        "Maintain the lead funnel so the sales team works a consistent queue of vetted prospects rather than raw lists."
      ],
      tools: ["Bark", "Upwork", "Twine", "LinkedIn", "Facebook", "Data scraping", "CRM", "Email sequencing"]
    },
    {
      role: "Lead Generation Specialist", co: "KamSoft Technologies", loc: "Karachi, Pakistan",
      date: "Apr 2025 — Apr 2026", logo: "assets/companies/kamsoft.png",
      points: [
        "Identified and qualified potential clients through Bark, Upwork and Twine, handling bid submissions and first-response messaging.",
        "Scraped and cleaned prospect data, then loaded it into tracked outreach campaigns across email and LinkedIn.",
        "Managed the lead funnel end to end, supplying the sales team with qualified prospects and keeping pipeline records current."
      ],
      tools: ["Bark", "Upwork", "Twine", "Bid writing", "Data scraping", "Email campaigns", "LinkedIn outreach"]
    },
    {
      role: "Marketing Executive and Lead Generation Specialist", co: "Polani Textiles", loc: "Karachi, Pakistan",
      date: "Nov 2024 — Apr 2025", logo: "assets/companies/polani.png",
      about: "Terry, linen and garments manufacturer selling into export markets.",
      points: [
        "Conducted global market research to identify buyers and importers in target textile markets.",
        "Opened contact through email campaigns, LinkedIn outreach and cold calling, documenting decision-maker details for each account.",
        "Passed qualified leads to marketing managers with research notes attached, shortening the time to first sales conversation."
      ],
      tools: ["Market research", "Buyer and importer sourcing", "Cold calling", "Email campaigns", "LinkedIn outreach"]
    },
    {
      role: "Lead Generation Manager", co: "Sun Technical Services", loc: "Karachi, Pakistan",
      date: "Oct 2023 — Nov 2024", logo: "assets/companies/suntechnical.png",
      points: [
        "Managed a lead generation team covering email marketing, cold calling and LinkedIn outreach.",
        "Set outreach targets, reviewed lead quality and ran the handoff process into the sales team.",
        "Analysed lead generation metrics each month and adjusted targeting, messaging and channel mix against targets.",
        "Documented outreach processes and trained team members on qualification criteria and CRM entry standards."
      ],
      tools: ["Team management", "Target setting", "Lead quality review", "Monthly metrics", "Process documentation", "CRM standards"]
    },
    {
      role: "Lead Generation Specialist", co: "Geeks Logicity LLC", loc: "Karachi, Pakistan",
      date: "Jun 2022 — Oct 2023", logo: "assets/companies/geekslogicity.png",
      points: [
        "Generated B2B leads through targeted email marketing, cold calling and LinkedIn outreach.",
        "Maintained an active pipeline and tracked every prospect through to sales handoff in the CRM.",
        "Reviewed campaign metrics to refine subject lines, sequencing and target lists."
      ],
      tools: ["B2B prospecting", "Email marketing", "Cold calling", "LinkedIn outreach", "CRM", "Campaign metrics"]
    },
    {
      role: "Customer Support Executive", co: "ibex", loc: "Karachi, Pakistan",
      date: "Oct 2021 — Jun 2022", logo: "assets/companies/ibex.png",
      points: [
        "Handled customer enquiries and troubleshooting over live chat, managing several concurrent chat sessions.",
        "Logged every interaction in the CRM and escalated complex cases to specialist support teams."
      ],
      tools: ["Live chat support", "CRM logging", "Case escalation"]
    }
  ];

  var EDU = [{
    role: "Bachelor of Commerce (B.Com)", co: "University of Karachi", date: "2021",
    logo: "assets/education/university-of-karachi.png",
    points: ["Bachelor of Commerce, completed 2021."], tools: []
  }];

  var SKILLS = [
    { icon: "target", title: "Finding the right accounts",
      items: ["Lead generation and prospecting", "B2B lead qualification", "Market and account research", "Data scraping", "Decision-maker verification"] },
    { icon: "send", title: "Getting a reply",
      items: ["Cold email sequencing", "Email marketing", "LinkedIn outreach", "Sales Navigator", "Cold calling", "First-response messaging"] },
    { icon: "grid", title: "Marketplace sourcing",
      items: ["Bark", "Upwork", "Twine", "Bid writing", "Facebook sourcing"] },
    { icon: "flow", title: "Keeping the funnel clean",
      items: ["CRM management", "Pipeline and funnel management", "Lead tracking and reporting", "Qualification criteria", "Sales handoff"] },
    { icon: "users", title: "Running a team",
      items: ["Team management", "Outreach targets", "Lead quality review", "Process documentation", "Training"] },
    { icon: "code", title: "Building the tooling",
      items: ["Next.js", "TypeScript", "Google Sheets API", "Docker", "Cloud Run"] }
  ];

  var ICONS = {
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    send: '<path d="M21 3 10.5 13.5"/><path d="M21 3l-6.5 18-4-8-8-4z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
    flow: '<path d="M4 6h10M4 12h16M4 18h7"/><circle cx="18" cy="6" r="2.2"/><circle cx="15" cy="18" r="2.2"/>',
    users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20a6.4 6.4 0 0 1 12.4 0"/><path d="M16.5 5.2a3.4 3.4 0 0 1 0 5.9M18 20a6.6 6.6 0 0 0-2-4.4"/>',
    code: '<path d="M8.5 16.5 4 12l4.5-4.5M15.5 7.5 20 12l-4.5 4.5M13.5 4.5l-3 15"/>'
  };

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  /* ---------------- render timelines ---------------- */
  function renderTimeline(el, list, kind) {
    if (!el) return;
    el.innerHTML = list.map(function (r, i) {
      return '<li class="t-item" data-kind="' + kind + '" data-i="' + i + '">' +
        '<span class="t-dot"></span>' +
        '<button class="t-card" type="button">' +
          '<span class="t-logo"><img src="' + r.logo + '" alt="' + esc(r.co) + ' logo" loading="lazy"></span>' +
          '<span class="t-text">' +
            '<span class="t-role">' + esc(r.role) + (r.now ? '<span class="t-now">Now</span>' : '') + '</span>' +
            '<p class="t-co">' + esc(r.co) + (r.loc ? ' &middot; ' + esc(r.loc) : '') + '</p>' +
          '</span>' +
          '<span class="t-meta"><span class="t-date">' + esc(r.date) + '</span><span class="t-open">Details</span></span>' +
        '</button></li>';
    }).join("");
  }
  renderTimeline(document.getElementById("timeline"), ROLES, "role");
  renderTimeline(document.getElementById("edu-timeline"), EDU, "edu");

  /* ---------------- skills ---------------- */
  var sg = document.getElementById("skills-grid");
  if (sg) {
    sg.innerHTML = SKILLS.map(function (s) {
      return '<article class="sk reveal"><span class="sk-i"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[s.icon] + '</svg></span>' +
        '<h3>' + esc(s.title) + '</h3><ul>' + s.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join("") + '</ul></article>';
    }).join("");
  }

  /* ---------------- modal ---------------- */
  var modal = document.getElementById("modal");
  var mbody = document.getElementById("modal-body");
  function openCard(kind, i) {
    var r = (kind === "edu" ? EDU : ROLES)[i];
    if (!r) return;
    mbody.innerHTML =
      '<div class="m-head"><img src="' + r.logo + '" alt="' + esc(r.co) + ' logo">' +
      '<div><h3>' + esc(r.role) + '</h3><p>' + esc(r.co) + (r.loc ? ' &middot; ' + esc(r.loc) : '') + ' &middot; ' + esc(r.date) + '</p></div></div>' +
      '<div class="m-body">' +
      (r.about ? '<h4>About the company</h4><p style="margin-bottom:22px;color:#3E4659;font-size:16px">' + esc(r.about) + '</p>' : '') +
      '<h4>' + (kind === "edu" ? "Qualification" : "Responsibilities and contributions") + '</h4><ul>' +
      r.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ul>' +
      (r.tools && r.tools.length ? '<h4 class="mt">Channels and tools</h4><ul class="m-tools">' +
        r.tools.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>' : "") +
      '</div>';
    if (typeof modal.showModal === "function") { modal.showModal(); } else { modal.setAttribute("open", ""); }
  }
  document.addEventListener("click", function (e) {
    var card = e.target.closest(".t-card");
    if (card) {
      var li = card.closest(".t-item");
      openCard(li.dataset.kind, parseInt(li.dataset.i, 10));
      return;
    }
    if (e.target.id === "modal-x") { modal.close ? modal.close() : modal.removeAttribute("open"); }
  });
  if (modal) {
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  }

  /* ---------------- reveal + timeline fill + scrollspy ---------------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;
  if (io) {
    document.querySelectorAll(".reveal, .t-item").forEach(function (n, i) {
      n.style.transitionDelay = (Math.min(i % 6, 5) * 70) + "ms";
      io.observe(n);
    });
  } else {
    document.querySelectorAll(".reveal, .t-item").forEach(function (n) { n.classList.add("in"); });
  }

  var nav = document.getElementById("nav");
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var timelines = Array.prototype.slice.call(document.querySelectorAll(".timeline"));

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle("stuck", y > 24);

    timelines.forEach(function (tl) {
      var r = tl.getBoundingClientRect();
      var mid = window.innerHeight * 0.62;
      var p = (mid - r.top) / r.height;
      p = Math.max(0, Math.min(1, p));
      tl.style.setProperty("--fill", (p * 100) + "%");
      Array.prototype.slice.call(tl.children).forEach(function (li) {
        var lr = li.getBoundingClientRect();
        li.classList.toggle("lit", lr.top < mid && lr.bottom > 0);
      });
    });

    var active = -1;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top <= 140) active = i;
    });
    links.forEach(function (a, i) { a.classList.toggle("active", i === active); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------------- mobile menu ---------------- */
  var burger = document.getElementById("burger");
  var menu = document.querySelector(".nav-links");
  if (burger) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------------- hero: 3D parallax on the figure ---------------- */
  var avatar = document.getElementById("avatar");
  var figure = document.getElementById("figure");
  if (avatar && figure && !reduce) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    window.addEventListener("pointermove", function (e) {
      var w = window.innerWidth, h = window.innerHeight;
      tx = (e.clientX / w - 0.5) * 2;
      ty = (e.clientY / h - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    function tick() {
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      avatar.style.transform = "rotateY(" + (cx * 7.5).toFixed(2) + "deg) rotateX(" + (-cy * 4.5).toFixed(2) +
        "deg) translate3d(" + (cx * 14).toFixed(1) + "px," + (cy * 9).toFixed(1) + "px,0)";
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) { raf = requestAnimationFrame(tick); } else { raf = null; }
    }
  }

  /* ---------------- hero: WebGL depth field ---------------- */
  (function scene() {
    var cv = document.getElementById("scene");
    if (!cv || typeof THREE === "undefined") return;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
    } catch (err) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    var host = cv.parentNode;
    var w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);

    var sc = new THREE.Scene();
    var cam = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
    cam.position.z = 15;

    var count = window.innerWidth < 760 ? 520 : 1100;
    var pos = new Float32Array(count * 3);
    var col = new Float32Array(count * 3);
    var warm = new THREE.Color(0xDE5D73), cool = new THREE.Color(0x7FA8E8);
    for (var i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 42;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 22 - 4;
      var c = Math.random() < 0.3 ? warm : cool;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({
      size: 0.085, vertexColors: true, transparent: true, opacity: 0.72, depthWrite: false
    }));
    sc.add(pts);

    var ringMat = new THREE.MeshBasicMaterial({ color: 0x2C4772, transparent: true, opacity: 0.5, wireframe: true });
    var ring = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.06, 6, 110), ringMat);
    ring.rotation.x = 1.15; ring.position.set(3, -0.5, -6);
    sc.add(ring);
    var ring2 = new THREE.Mesh(new THREE.TorusGeometry(13.5, 0.05, 6, 120),
      new THREE.MeshBasicMaterial({ color: 0x6B2437, transparent: true, opacity: 0.42, wireframe: true }));
    ring2.rotation.x = 1.3; ring2.rotation.z = 0.5; ring2.position.set(2, 0.5, -9);
    sc.add(ring2);

    /* constellation: lines wake up around the cursor */
    var MAXSEG = 170;
    var lineGeo = new THREE.BufferGeometry();
    var linePos = new Float32Array(MAXSEG * 6);
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
    lineGeo.setDrawRange(0, 0);
    var lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({
      color: 0x9FC0F0, transparent: true, opacity: 0.0, depthWrite: false
    }));
    sc.add(lines);

    var ray = new THREE.Raycaster();
    var plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 4);
    var hit = new THREE.Vector3();
    var ndc = new THREE.Vector2();
    var vtmp = new THREE.Vector3();
    var near = [];
    var hover = false, lineAlpha = 0;

    function linkUp() {
      lineAlpha += ((hover ? 0.5 : 0) - lineAlpha) * 0.08;
      lines.material.opacity = lineAlpha;
      if (lineAlpha < 0.01) { lineGeo.setDrawRange(0, 0); return; }

      ndc.set(mx * 2, -my * 2);
      ray.setFromCamera(ndc, cam);
      if (!ray.ray.intersectPlane(plane, hit)) { lineGeo.setDrawRange(0, 0); return; }

      pts.updateMatrixWorld();
      near.length = 0;
      for (var i = 0; i < count && near.length < 56; i++) {
        vtmp.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]).applyMatrix4(pts.matrixWorld);
        if (vtmp.distanceTo(hit) < 6.4) near.push(vtmp.clone());
      }

      var n = 0;
      for (var a = 0; a < near.length && n < MAXSEG; a++) {
        if (near[a].distanceTo(hit) < 3.4) {
          linePos[n * 6] = hit.x; linePos[n * 6 + 1] = hit.y; linePos[n * 6 + 2] = hit.z;
          linePos[n * 6 + 3] = near[a].x; linePos[n * 6 + 4] = near[a].y; linePos[n * 6 + 5] = near[a].z;
          n++;
        }
        for (var b = a + 1; b < near.length && n < MAXSEG; b++) {
          if (near[a].distanceTo(near[b]) < 3.1) {
            linePos[n * 6] = near[a].x; linePos[n * 6 + 1] = near[a].y; linePos[n * 6 + 2] = near[a].z;
            linePos[n * 6 + 3] = near[b].x; linePos[n * 6 + 4] = near[b].y; linePos[n * 6 + 5] = near[b].z;
            n++;
          }
        }
      }
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.setDrawRange(0, n * 2);
    }

    var mx = 0, my = 0;
    window.addEventListener("pointermove", function (e) {
      mx = (e.clientX / window.innerWidth - 0.5);
      my = (e.clientY / window.innerHeight - 0.5);
      var r = host.getBoundingClientRect();
      hover = e.clientY >= r.top && e.clientY <= r.bottom;
    }, { passive: true });
    window.addEventListener("pointerleave", function () { hover = false; });

    function resize() {
      w = host.clientWidth; h = host.clientHeight;
      if (!w || !h) return;
      cam.aspect = w / h; cam.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener("resize", resize);
    resize();

    var t = 0, visible = true;
    document.addEventListener("visibilitychange", function () { visible = !document.hidden; });
    function draw() {
      t += 0.0032;
      pts.rotation.y = t * 0.6;
      pts.rotation.x = Math.sin(t * 0.7) * 0.06;
      ring.rotation.z = t * 0.5;
      ring2.rotation.z = -t * 0.35;
      linkUp();
      cam.position.x += (mx * 2.4 - cam.position.x) * 0.045;
      cam.position.y += (-my * 1.4 - cam.position.y) * 0.045;
      cam.lookAt(0, 0, 0);
      renderer.render(sc, cam);
    }
    if (reduce) { draw(); return; }
    (function loop() {
      if (visible && host.getBoundingClientRect().bottom > 0) draw();
      requestAnimationFrame(loop);
    })();
  })();

  /* ---------------- contact form ---------------- */
  var form = document.getElementById("cform");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("f-name");
      var email = document.getElementById("f-email");
      var msg = document.getElementById("f-msg");
      var status = document.getElementById("f-status");
      var bad = false;
      [name, email, msg].forEach(function (f) {
        var ok = f.value.trim().length > 1 && (f.type !== "email" || /\S+@\S+\.\S+/.test(f.value));
        f.classList.toggle("bad", !ok);
        if (!ok) bad = true;
      });
      if (bad) { status.textContent = "Fill in your name, a valid email and a message."; return; }
      var body = msg.value.trim() + "\n\n" + name.value.trim() + "\n" + email.value.trim();
      var subject = "Portfolio enquiry from " + name.value.trim();
      var href = "mailto:ku.abbasi1@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      function fallback() {
        status.textContent = "Message copied. Send it to ku.abbasi1@gmail.com";
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(body).then(fallback, fallback);
      } else { fallback(); }
      try { window.location.href = href; } catch (err) { /* mail app may be unavailable */ }
    });
  }
})();
