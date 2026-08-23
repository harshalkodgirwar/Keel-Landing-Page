document.addEventListener('DOMContentLoaded', () => {

  // --- Theme Toggle ---
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('theme') || 'light';
  let onThemeChange = null;
  
  document.documentElement.setAttribute('data-theme', storedTheme);
  updateThemeIcon(storedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    if (onThemeChange) {
      onThemeChange(newTheme);
    }
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeToggle.innerHTML = `
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
    } else {
      themeToggle.innerHTML = `
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
    }
  }


  // --- Custom Cursor Follower ---
  const cursorBadge = document.getElementById('cursorBadge');
  const cursorText = document.getElementById('cursorText');
  
  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;
  let isMoving = false;
  let idleTimeout;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    if (!isMoving) {
      cursorBadge.style.opacity = '1';
      cursorBadge.style.transform = 'translate(-50%, -50%) scale(1)';
      isMoving = true;
    }
    
    clearTimeout(idleTimeout);
    idleTimeout = setTimeout(() => {
      cursorBadge.style.opacity = '0';
      cursorBadge.style.transform = 'translate(-50%, -50%) scale(0.9)';
      isMoving = false;
    }, 2000);
  });

  // Smooth lerp for cursor follower
  function updateCursorPos() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;
    cursorBadge.style.left = `${currentX + 15}px`;
    cursorBadge.style.top = `${currentY + 15}px`;
    requestAnimationFrame(updateCursorPos);
  }
  updateCursorPos();

  // Hover triggers to change text in cursor follower
  const interactiveElements = [
    { selector: '.btn', text: 'EXPLORE NOW' },
    { selector: '.sim-tab-btn', text: 'INSPECT STEP' },
    { selector: '.theater-tab-btn', text: 'PLAY STORY' },
    { selector: '.network-node-group', text: 'INSPECT NODE' },
    { selector: '.faq-trigger', text: 'REVEAL ANSWER' }
  ];

  interactiveElements.forEach(({ selector, text }) => {
    document.querySelectorAll(selector).forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorText.textContent = text;
        cursorBadge.style.borderColor = 'var(--text-primary)';
      });
      el.addEventListener('mouseleave', () => {
        cursorText.textContent = 'MONITORING ACTIVE';
        cursorBadge.style.borderColor = 'rgba(255, 255, 255, 0.2)';
      });
    });
  });


  // --- OS Emulator Simulator Panel ---
  const simTabs = document.querySelectorAll('.sim-tab-btn');
  const simPanels = document.querySelectorAll('.osd-scene');
  
  simTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      // Deactivate all
      simTabs.forEach(btn => btn.classList.remove('active'));
      simTabs.forEach(btn => btn.setAttribute('aria-selected', 'false'));
      simPanels.forEach(panel => panel.classList.remove('active'));

      // Activate clicked
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const targetPanel = document.getElementById(tab.getAttribute('aria-controls'));
      targetPanel.classList.add('active');
      
      // Trigger scene-specific animations
      triggerSceneAnimation(index + 1);
    });
  });

  function triggerSceneAnimation(stepNum) {
    if (stepNum === 1) {
      // Re-trigger typing
      const comp = document.getElementById('composerWidget');
      const textLine = document.getElementById('composerTypeLine');
      comp.classList.remove('typing');
      void comp.offsetWidth; // Trigger reflow
      comp.classList.add('typing');
    } 
    else if (stepNum === 2) {
      // Sequentially load scan items
      for (let i = 1; i <= 3; i++) {
        const spin = document.getElementById(`spin${i}`);
        const tick = document.getElementById(`tick${i}`);
        spin.style.display = 'inline-block';
        tick.style.display = 'none';
        
        setTimeout(() => {
          spin.style.display = 'none';
          tick.style.display = 'inline-flex';
        }, i * 800);
      }
    }
    else if (stepNum === 5) {
      // Sequentially fill audit logs
      const box = document.getElementById('auditLogBox');
      const entries = box.querySelectorAll('.audit-entry');
      entries.forEach(e => e.style.opacity = '0');
      
      entries.forEach((entry, idx) => {
        setTimeout(() => {
          entry.style.opacity = '1';
          entry.style.animation = 'fadeIn 0.3s ease forwards';
          box.scrollTop = box.scrollHeight;
        }, idx * 600);
      });
    }
  }

  // Interactive toggle between Option A and B in Step 4
  const mitA = document.getElementById('mitOptionA');
  const mitB = document.getElementById('mitOptionB');

  if (mitA && mitB) {
    [mitA, mitB].forEach(option => {
      option.addEventListener('click', () => {
        mitA.classList.remove('selected');
        mitB.classList.remove('selected');
        option.classList.add('selected');
        
        // Show status update text in cursor
        cursorText.textContent = option === mitB ? 'RECOMMENDED OPTION' : 'HIGH FREIGHT COST';
      });
    });
  }


  // --- Interactive Storyteller (The Three Acts) ---
  const actButtons = [
    document.getElementById('actBtn1'),
    document.getElementById('actBtn2'),
    document.getElementById('actBtn3')
  ];
  const captionText = document.getElementById('theaterCaptionText');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const playPauseText = document.getElementById('playPauseText');
  const progressFill = document.getElementById('progressBarFill');
  const timer = document.getElementById('theaterTimer');

  const actCaptions = [
    "Phase I: Keel re-reads inventory records, projects consumption, and reconciles stock discrepancy unprompted to establish a true coverage baseline.",
    "Phase II: Keel checks carrier records to verify supplier dispatch assertions, flags contradictions, scorecards reliability, and evaluates certified split alternatives.",
    "Phase III: Keel compares cost of speed vs delay, routes through approvals for costs exceeding the threshold, writes POs, and commits the secure audit trail."
  ];

  let currentAct = 0;
  let isPlaying = true;
  let playInterval;
  let progress = 0;
  const slideDuration = 6000; // 6 seconds per slide
  const tickRate = 50; // Progress bar refresh rate (ms)

  function showAct(index) {
    actButtons.forEach(btn => btn.classList.remove('active'));
    actButtons[index].classList.add('active');
    captionText.textContent = actCaptions[index];
    timer.textContent = `0${index + 1} / 03`;
    currentAct = index;
    progress = 0;

    // Select all high-fidelity overlay elements
    const storyActTitle = document.getElementById('storyActTitle');
    const ovCardA = document.getElementById('ovCardA');
    const ovCardB = document.getElementById('ovCardB');
    const ovCardC = document.getElementById('ovCardC');
    const ovStampA = document.getElementById('ovStampA');
    const ovStampB = document.getElementById('ovStampB');
    const ovStampC = document.getElementById('ovStampC');
    const ovTwinTitle = document.getElementById('ovTwinTitle');
    const ovTwin1 = document.getElementById('ovTwin1');
    const ovTwin2 = document.getElementById('ovTwin2');
    const ovTwin3 = document.getElementById('ovTwin3');
    const ovTwin4 = document.getElementById('ovTwin4');

    // SVG elements
    const svgPathA = document.getElementById('svgPathA');
    const svgNodeA = document.getElementById('svgNodeA');
    const svgPathB = document.getElementById('svgPathB');
    const svgNodeFactory = document.getElementById('svgNodeFactory');
    const svgNodeAgent = document.getElementById('svgNodeAgent');
    const svgNodeWH = document.getElementById('svgNodeWH');
    const svgChecks = document.getElementById('svgChecks');
    const svgDataLine = document.getElementById('svgDataLine');
    const svgPathC = document.getElementById('svgPathC');
    const svgNodeC = document.getElementById('svgNodeC');
    const svgBlocker = document.getElementById('svgBlocker');

    if (!storyActTitle || !ovCardA) return;

    // Reset stamps classes
    [ovStampA, ovStampB, ovStampC].forEach(s => {
      s.className = 'ov-stamp';
      s.classList.remove('show');
    });

    // Reset card dims
    [ovCardA, ovCardB, ovCardC].forEach(c => c.classList.remove('dimmed'));

    if (index === 0) {
      // Act I: Perceive & Rank
      storyActTitle.textContent = "KEEL LOOP · PHASE I · PERCEIVE & RANK";
      
      // Update Card A (Stock Reconciliation)
      document.getElementById('ovCardAPrice').textContent = "304 Units";
      document.getElementById('ovCardAMeta').textContent = "Reconciled · Usable stock cover";
      ovStampA.textContent = "ACTIVE";
      ovStampA.className = 'ov-stamp green show';

      // Update Card B (ERP Record)
      document.getElementById('ovCardBPrice').textContent = "800 Units";
      document.getElementById('ovCardBMeta').textContent = "ERP Claim · Overstated stock";
      ovStampB.textContent = "DISCREPANCY";
      ovStampB.className = 'ov-stamp red show';

      // Card C is Supplier Vague Email
      document.getElementById('ovCardCPrice').textContent = "Excluded";
      document.getElementById('ovCardCMeta').textContent = "PO-7712 · Vague supplier reply";
      ovStampC.textContent = "BLOCKED";
      ovStampC.className = 'ov-stamp red show';

      // Twin card
      ovTwinTitle.textContent = "PERCEPTION JOURNAL · PHASE I";
      ovTwin1.innerHTML = "status · ERP overstatement detected";
      ovTwin2.innerHTML = "usable stock · 304 units";
      ovTwin3.innerHTML = "daily usage · 112 units / day";
      ovTwin4.innerHTML = "time to stockout · 2.7 days (risk)";

      // SVG States
      svgPathA.style.opacity = "0.15";
      svgNodeA.style.opacity = "0.15";
      
      svgPathB.style.opacity = "0.5";
      svgPathB.style.stroke = "#475569"; // neutral grey
      svgNodeFactory.style.stroke = "#475569";
      svgNodeAgent.style.opacity = "0.2";
      svgNodeWH.style.opacity = "0.2";
      svgChecks.style.opacity = "0";
      svgDataLine.style.opacity = "0.15";

      svgPathC.style.opacity = "0.15";
      svgNodeC.style.opacity = "0.15";
      svgBlocker.style.opacity = "1";
    }
    else if (index === 1) {
      // Act II: Decide & Act
      storyActTitle.textContent = "KEEL LOOP · PHASE II · DECIDE & ACT";

      // Card A: Lying Supplier
      document.getElementById('ovCardAPrice').textContent = "Caught Lie";
      document.getElementById('ovCardAMeta').textContent = "Supplier says shipped; no carrier record";
      ovStampA.textContent = "REJECTED";
      ovStampA.className = 'ov-stamp red show';
      
      // Card B: Uncertified Supplier
      document.getElementById('ovCardBPrice').textContent = "Bharath P.";
      document.getElementById('ovCardBMeta').textContent = "Cheapest but fails quality gates";
      ovStampB.textContent = "REJECTED";
      ovStampB.className = 'ov-stamp red show';

      // Card C: Selected Route Escape
      document.getElementById('ovCardCPrice').textContent = "Secured";
      document.getElementById('ovCardCMeta').textContent = "Split-sourcing & buffer release";
      ovStampC.textContent = "SELECTED";
      ovStampC.className = 'ov-stamp green show';

      // Twin card
      ovTwinTitle.textContent = "ACTION JOURNAL · PHASE II";
      ovTwin1.innerHTML = "supplier memory · penalized (0.88 -> 0.53)";
      ovTwin2.innerHTML = "alternate sourcing · continuous checks";
      ovTwin3.innerHTML = "expedite vs delay · price compared";
      ovTwin4.innerHTML = "mitigation · split & buffer release";

      // SVG States - evaluating pathways
      svgPathA.style.opacity = "0.8";
      svgNodeA.style.opacity = "1.0";
      
      svgPathB.style.opacity = "0.3";
      svgPathB.style.stroke = "#475569";
      svgNodeFactory.style.stroke = "#475569";
      svgNodeAgent.style.opacity = "0.2";
      svgNodeWH.style.opacity = "0.2";
      svgChecks.style.opacity = "0";
      svgDataLine.style.opacity = "0.15";

      svgPathC.style.opacity = "0.8";
      svgNodeC.style.opacity = "1.0";
      svgBlocker.style.opacity = "1";
    }
    else if (index === 2) {
      // Act III: Escalate & Record
      storyActTitle.textContent = "KEEL LOOP · PHASE III · ESCALATE & RECORD";

      // Card A: Threshold limits checked
      document.getElementById('ovCardAPrice').textContent = "₹1.5 Lakh";
      document.getElementById('ovCardAMeta').textContent = "Autonomous threshold limit check";
      ovStampA.textContent = "EXCEEDED";
      ovStampA.className = 'ov-stamp red show';

      // Card B: Signed decision brief
      document.getElementById('ovCardBPrice').textContent = "Signed";
      document.getElementById('ovCardBMeta').textContent = "Manager approved brief with costs";
      ovStampB.textContent = "APPROVED";
      ovStampB.className = 'ov-stamp green show';

      // Card C: Audit trails committed
      document.getElementById('ovCardCPrice').textContent = "Locked";
      document.getElementById('ovCardCMeta').textContent = "Immutable audit JSON ledger";
      ovStampC.textContent = "COMMITTED";
      ovStampC.className = 'ov-stamp green show';

      // Twin card
      ovTwinTitle.textContent = "AUDIT VERIFIER · PHASE III";
      ovTwin1.innerHTML = "action cost · ₹1.6 lakh (mitigated)";
      ovTwin2.innerHTML = "downtime cost · ₹9.6 lakh (avoided)";
      ovTwin3.innerHTML = 'decision brief · manager signed <span class="ok">✓</span>';
      ovTwin4.innerHTML = "verification hash · 7b1c...19a8 (secured)";

      // SVG States - Selected path lights up green
      svgPathA.style.opacity = "0.15";
      svgNodeA.style.opacity = "0.15";
      
      svgPathB.style.opacity = "1.0";
      svgPathB.style.stroke = "#42A77E"; // green
      svgNodeFactory.style.stroke = "#42A77E";
      svgNodeAgent.style.opacity = "1.0";
      svgNodeWH.style.opacity = "1.0";
      svgChecks.style.opacity = "1.0"; // ticks appear above nodes
      svgDataLine.style.opacity = "1.0";

      svgPathC.style.opacity = "0.15";
      svgNodeC.style.opacity = "0.15";
      svgBlocker.style.opacity = "0"; // blocker removed!
    }
  }


  function startAutoplay() {
    clearInterval(playInterval);
    playInterval = setInterval(() => {
      if (isPlaying) {
        progress += (tickRate / slideDuration) * 100;
        progressFill.style.width = `${progress}%`;

        if (progress >= 100) {
          progress = 0;
          let nextAct = (currentAct + 1) % 3;
          showAct(nextAct);
        }
      }
    }, tickRate);
  }

  function togglePlayPause() {
    isPlaying = !isPlaying;
    if (isPlaying) {
      playPauseText.textContent = "PAUSE";
      playIcon.style.display = "none";
      pauseIcon.style.display = "block";
    } else {
      playPauseText.textContent = "PLAY";
      playIcon.style.display = "block";
      pauseIcon.style.display = "none";
    }
  }

  actButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      showAct(index);
      progress = 0;
      progressFill.style.width = '0%';
      // If user clicks, pause autoplay so they can inspect
      if (isPlaying) {
        togglePlayPause();
      }
    });
  });

  playPauseBtn.addEventListener('click', togglePlayPause);

  // Initialize storyteller
  // --- Upgraded 3D Interactive AIS Shipping Globe (WebGL) ---
  const container = document.getElementById('globeContainer');
  
  if (container && typeof THREE !== 'undefined') {
    // Clear loader
    const loader = document.getElementById('globeLoader');
    if (loader) loader.remove();

    const width = container.clientWidth;
    const height = 500;

    // Threat simulation states
    let suezBlockActive = false;
    let weatherAlertActive = false;
    let shanghaiCongestedActive = false;

    // 1. Scene, Camera, Renderer Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 1, 1000);
    camera.position.set(0, 80, 280);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // 2. Orbit Controls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.minDistance = 160;
    controls.maxDistance = 400;
    controls.autoRotate = false;

    // 3. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.55);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    // 4. Globe Group
    const globeGroup = new THREE.Group();
    globeGroup.rotation.y = 2.5; // Rotate to center Indian Ocean / Arabian Sea
    scene.add(globeGroup);

    const R = 90; // Globe Radius

    // 5. Procedural 2D World Map Continent Projection
    const canvasMap = document.createElement('canvas');
    canvasMap.width = 360;
    canvasMap.height = 180;
    const ctxMap = canvasMap.getContext('2d');
    ctxMap.fillStyle = '#000000';
    ctxMap.fillRect(0, 0, 360, 180);
    ctxMap.fillStyle = '#ffffff';

    // Draw simplified continent vectors
    // North America
    ctxMap.beginPath();
    ctxMap.moveTo(25, 20); ctxMap.lineTo(100, 20); ctxMap.lineTo(125, 45); ctxMap.lineTo(100, 65);
    ctxMap.lineTo(80, 80); ctxMap.lineTo(60, 85); ctxMap.lineTo(40, 50); ctxMap.closePath(); ctxMap.fill();
    // South America
    ctxMap.beginPath();
    ctxMap.moveTo(95, 75); ctxMap.lineTo(130, 95); ctxMap.lineTo(110, 135); ctxMap.lineTo(95, 170);
    ctxMap.lineTo(85, 115); ctxMap.closePath(); ctxMap.fill();
    // Eurasia (Europe + Asia)
    ctxMap.beginPath();
    ctxMap.moveTo(170, 25); ctxMap.lineTo(340, 25); ctxMap.lineTo(345, 65); ctxMap.lineTo(330, 85);
    ctxMap.lineTo(290, 90); ctxMap.lineTo(270, 75); ctxMap.lineTo(250, 75); ctxMap.lineTo(240, 55);
    ctxMap.lineTo(170, 55); ctxMap.closePath(); ctxMap.fill();
    // Africa
    ctxMap.beginPath();
    ctxMap.moveTo(165, 55); ctxMap.lineTo(220, 60); ctxMap.lineTo(235, 95); ctxMap.lineTo(215, 135);
    ctxMap.lineTo(190, 135); ctxMap.lineTo(165, 85); ctxMap.closePath(); ctxMap.fill();
    // India
    ctxMap.beginPath();
    ctxMap.moveTo(252, 75); ctxMap.lineTo(268, 75); ctxMap.lineTo(260, 92); ctxMap.closePath(); ctxMap.fill();
    // Japan
    ctxMap.beginPath();
    ctxMap.moveTo(330, 40); ctxMap.lineTo(336, 40); ctxMap.lineTo(332, 55); ctxMap.closePath(); ctxMap.fill();
    // Australia
    ctxMap.beginPath();
    ctxMap.moveTo(300, 105); ctxMap.lineTo(340, 110); ctxMap.lineTo(330, 140); ctxMap.lineTo(295, 130); ctxMap.closePath(); ctxMap.fill();

    const imgData = ctxMap.getImageData(0, 0, 360, 180);

    // 6. Dotted Holographic Land Particles
    const dotsGeometry = new THREE.BufferGeometry();
    const positions = [];

    for (let y = 0; y < 180; y += 3) {
      for (let x = 0; x < 360; x += 3) {
        const idx = (y * 360 + x) * 4;
        if (imgData.data[idx] > 128) {
          const lng = x - 180;
          const lat = 90 - y;
          const phi = (90 - lat) * (Math.PI / 180);
          const theta = (lng + 180) * (Math.PI / 180);

          positions.push(
            -(R * Math.sin(phi) * Math.sin(theta)),
            R * Math.cos(phi),
            R * Math.sin(phi) * Math.cos(theta)
          );
        }
      }
    }

    dotsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

    const getDotColor = (theme) => {
      return theme === 'dark' ? 0xa78bfa : 0x7c3aed; // Light wisteria / Royal purple
    };

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const dotsMaterial = new THREE.PointsMaterial({
      color: getDotColor(currentTheme),
      size: 1.8,
      transparent: true,
      opacity: 0.65
    });

    const dots = new THREE.Points(dotsGeometry, dotsMaterial);
    globeGroup.add(dots);

    // 7. Base Solid Ocean Sphere
    const sphereGeo = new THREE.SphereGeometry(R - 0.8, 32, 32);
    const getOceanColor = (theme) => {
      return theme === 'dark' ? 0x050c18 : 0xf4f1f7; // Midnight blue vs Lavender gray
    };
    const sphereMat = new THREE.MeshPhongMaterial({
      color: getOceanColor(currentTheme),
      transparent: true,
      opacity: 0.82,
      shininess: 15
    });
    const oceanSphere = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(oceanSphere);

    // 8. DB of Global Shipping Port Nodes
    const ports = [
      { name: "Rotterdam", lat: 51.92, lng: 4.48 },
      { name: "Suez Canal", lat: 29.97, lng: 32.53 },
      { name: "Aden", lat: 12.79, lng: 45.03 },
      { name: "Hormuz", lat: 26.56, lng: 56.45 },
      { name: "Malacca", lat: 2.50, lng: 101.50 },
      { name: "Singapore", lat: 1.35, lng: 103.82 },
      { name: "Shanghai", lat: 31.23, lng: 121.47 },
      { name: "Tokyo", lat: 35.67, lng: 139.65 },
      { name: "Panama Canal", lat: 9.08, lng: -79.69 },
      { name: "New York", lat: 40.71, lng: -74.00 }
    ];

    // Helper: Spherical to Cartesian
    function latLngToVector3(lat, lng, radius) {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.sin(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.cos(theta)
      );
    }

    // 9. Render Beacons & Glow Rings
    const portGroup = new THREE.Group();
    globeGroup.add(portGroup);

    ports.forEach(port => {
      const pos = latLngToVector3(port.lat, port.lng, R + 0.5);
      
      // Core dot
      const beaconGeo = new THREE.SphereGeometry(1.6, 12, 12);
      const beaconMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.copy(pos);
      portGroup.add(beacon);

      // Radar Ring
      const ringGeo = new THREE.RingGeometry(1.8, 3.2, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xef4444,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      portGroup.add(ring);

      // Save references for dynamic controls
      port.beaconMesh = beacon;
      port.ringMesh = ring;
    });

    // 10. Generate HTML overlay labels
    const labelContainer = document.createElement('div');
    labelContainer.style.position = 'absolute';
    labelContainer.style.top = '0';
    labelContainer.style.left = '0';
    labelContainer.style.width = '100%';
    labelContainer.style.height = '100%';
    labelContainer.style.pointerEvents = 'none';
    labelContainer.style.overflow = 'hidden';
    container.appendChild(labelContainer);

    ports.forEach(port => {
      const labelDiv = document.createElement('div');
      labelDiv.className = 'port-label-3d';
      labelDiv.textContent = port.name.toUpperCase();
      labelDiv.style.position = 'absolute';
      labelDiv.style.fontFamily = 'var(--font-mono)';
      labelDiv.style.fontSize = '8px';
      labelDiv.style.fontWeight = '600';
      labelDiv.style.color = 'var(--text-secondary)';
      labelDiv.style.textShadow = '0 1px 3px var(--bg-primary), 0 -1px 3px var(--bg-primary)';
      labelDiv.style.transform = 'translate(-50%, -100%)';
      labelDiv.style.pointerEvents = 'none';
      labelContainer.appendChild(labelDiv);
      port.labelEl = labelDiv;
    });

    // Initialize Texture Loader, Cargo Ship & Plane textures
    const textureLoader = new THREE.TextureLoader();
    const shipTexture = textureLoader.load('cargo-ship.png');
    const planeTexture = textureLoader.load('cargo-plane.png');

    // Helper: Create Sprite (Plane and Ship from loaded image textures)
    function createVesselSprite(type) {
      if (type === 'plane') {
        const spriteMat = new THREE.SpriteMaterial({
          map: planeTexture,
          transparent: true,
          depthWrite: false,
          depthTest: true
        });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.scale.set(6.5, 6.5, 1); // 1:1 aspect ratio matching the plane image
        return sprite;
      } else {
        const spriteMat = new THREE.SpriteMaterial({
          map: shipTexture,
          transparent: true,
          depthWrite: false,
          depthTest: true
        });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.scale.set(8.5, 6.4, 1); // 4:3 aspect ratio matching the cargo ship image
        return sprite;
      }
    }

    // 11. Generate Shipping Arcs and Vessel Trackers
    const routes = [
      { from: "Shanghai", to: "Singapore", type: "ship" },
      { from: "Singapore", to: "Malacca", type: "ship" },
      { from: "Malacca", to: "Aden", type: "ship" },
      { from: "Aden", to: "Suez Canal", type: "ship" },
      { from: "Suez Canal", to: "Rotterdam", type: "ship" },
      { from: "Aden", to: "Hormuz", type: "ship" },
      { from: "Singapore", to: "Tokyo", type: "plane" },
      { from: "Rotterdam", to: "New York", type: "plane" },
      { from: "New York", to: "Panama Canal", type: "ship" }
    ];

    const activeVessels = [];
    const arcLines = [];

    routes.forEach(route => {
      const portA = ports.find(p => p.name === route.from);
      const portB = ports.find(p => p.name === route.to);

      if (portA && portB) {
        const v1 = latLngToVector3(portA.lat, portA.lng, R);
        const v2 = latLngToVector3(portB.lat, portB.lng, R);

        const distance = v1.distanceTo(v2);
        // Plane routes fly high in atmosphere (0.48 height); ship routes hug ocean surface (0.05 height)
        const height = route.type === 'plane' ? distance * 0.48 : distance * 0.05;
        const vMid = v1.clone().add(v2).normalize();
        const vCtrl = vMid.multiplyScalar(R + height);

        const curve = new THREE.QuadraticBezierCurve3(v1, vCtrl, v2);
        const curvePoints = curve.getPoints(50);

        const arcGeo = new THREE.BufferGeometry().setFromPoints(curvePoints);
        
        const getArcColor = (theme) => {
          if (route.type === 'plane') {
            return theme === 'dark' ? 0xc084fc : 0x8b5cf6; // Bright flight trail
          } else {
            return theme === 'dark' ? 0x0ea5e9 : 0x0284c7; // Deep ocean sea lane wake
          }
        };

        const arcMat = new THREE.LineBasicMaterial({
          color: getArcColor(currentTheme),
          transparent: true,
          opacity: route.type === 'plane' ? 0.45 : 0.65
        });
        const arcLine = new THREE.Line(arcGeo, arcMat);
        globeGroup.add(arcLine);
        arcLine.vesselType = route.type; // Save type for theme changes
        arcLines.push(arcLine);

        // Vessel indicator (Plane emoji or custom loaded Cargo Ship sprite)
        const vesselSprite = createVesselSprite(route.type);
        globeGroup.add(vesselSprite);

        activeVessels.push({
          mesh: vesselSprite,
          curve: curve,
          type: route.type,
          baseScale: new THREE.Vector3(route.type === 'plane' ? 6.5 : 8.5, route.type === 'plane' ? 6.5 : 6.4, 1),
          progress: Math.random(),
          speed: route.type === 'plane' ? 0.0035 + Math.random() * 0.002 : 0.0012 + Math.random() * 0.001
        });
      }
    });

    // 12. Hook theme changer
    onThemeChange = (newTheme) => {
      const themeDotColor = getDotColor(newTheme);
      dots.material.color.setHex(themeDotColor);
      oceanSphere.material.color.setHex(getOceanColor(newTheme));
      
      arcLines.forEach(line => {
        if (line.vesselType === 'plane') {
          line.material.color.setHex(newTheme === 'dark' ? 0xc084fc : 0x8b5cf6);
        } else {
          line.material.color.setHex(newTheme === 'dark' ? 0x0ea5e9 : 0x0284c7);
        }
      });
      // Re-trigger text shadows update
      ports.forEach(port => {
        if (port.labelEl) {
          port.labelEl.style.textShadow = newTheme === 'dark' 
            ? '0 1px 3px rgba(0,0,0,0.85), 0 -1px 3px rgba(0,0,0,0.85)'
            : '0 1px 3px var(--bg-primary), 0 -1px 3px var(--bg-primary)';
        }
      });
    };

    // 13. Dynamic animation loop
    let isInteracting = false;
    let pulseTime = 0;

    controls.addEventListener('start', () => { isInteracting = true; });
    controls.addEventListener('end', () => { isInteracting = false; });

    const tempV = new THREE.Vector3();
    const camDir = new THREE.Vector3();
    const worldPos = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);

      // Auto rotation
      if (!isInteracting) {
        globeGroup.rotation.y += 0.0012;
      }

      // Pulse port beacon rings (dynamically adjusted per port for threat alerts)
      pulseTime += 0.04;
      const defaultRingScale = 1 + Math.sin(pulseTime * 2.5) * 0.35;
      const defaultRingOpacity = 0.8 - Math.sin(pulseTime * 2.5) * 0.35;

      ports.forEach(port => {
        if (port.ringMesh) {
          let scaleVal = defaultRingScale;
          let opacityVal = defaultRingOpacity;

          // If Shanghai congestion is active, Shanghai pulses 2.5x faster and wider
          if (shanghaiCongestedActive && port.name === "Shanghai") {
            const fastPulse = pulseTime * 6;
            scaleVal = 1.2 + Math.sin(fastPulse) * 0.7;
            opacityVal = 0.9 - Math.sin(fastPulse) * 0.4;
          }
          
          // If Suez Blockage is active, Suez Canal and Aden pulse faster and red
          if (suezBlockActive && (port.name === "Suez Canal" || port.name === "Aden")) {
            const fastPulse = pulseTime * 5;
            scaleVal = 1.1 + Math.sin(fastPulse) * 0.6;
            opacityVal = 0.9 - Math.sin(fastPulse) * 0.45;
          }

          port.ringMesh.scale.set(scaleVal, scaleVal, 1);
          port.ringMesh.material.opacity = opacityVal;
        }
      });

      // Animate vessels along paths with camera visibility check and orientation flip
      activeVessels.forEach(v => {
        let currentSpeed = v.speed;

        // If Shanghai port congestion is active, freeze Shanghai ships
        if (shanghaiCongestedActive && (v.curve.v1.name === "Shanghai" || v.curve.v2.name === "Shanghai")) {
          currentSpeed = 0;
        }

        // If Suez blockage is active, slow down Suez/Aden corridor ships to represent a queue backlog
        if (suezBlockActive && (v.curve.v1.name === "Suez Canal" || v.curve.v2.name === "Suez Canal")) {
          currentSpeed = v.speed * 0.15;
        }

        v.progress += currentSpeed;
        if (v.progress > 1) v.progress = 0;
        const pos = v.curve.getPointAt(v.progress);
        v.mesh.position.copy(pos);

        // Hide vessel if it is behind the globe's curve
        camDir.set(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
        worldPos.copy(pos).applyMatrix4(globeGroup.matrixWorld).sub(camera.position).normalize();
        const dot = camDir.dot(worldPos);

        v.mesh.visible = (dot >= 0.25);

        if (v.mesh.visible) {
          // Calculate heading in screen/camera space
          const tangent = v.curve.getTangentAt(v.progress);
          // Transform local tangent direction to camera view space
          const viewTangent = tangent.clone()
            .applyQuaternion(globeGroup.quaternion)
            .applyQuaternion(camera.quaternion.clone().invert());

          // Calculate travel angle in 2D screen/camera space
          const travelAngle = Math.atan2(viewTangent.y, viewTangent.x);

          let rot = 0;
          if (v.type === 'plane') {
            const planeDefaultAngle = Math.atan2(1, 1); // 45 degrees
            rot = travelAngle - planeDefaultAngle;
          } else {
            const shipDefaultAngle = Math.atan2(-0.55, -1); // ~ -150 degrees (down-left)
            rot = travelAngle - shipDefaultAngle;
          }

          // Normalize rotation to [-PI, PI]
          rot = Math.atan2(Math.sin(rot), Math.cos(rot));

          // If the rotation is greater than 90 degrees (tilted upside-down),
          // flip the Y-scale and adjust rotation by 180 degrees to keep it upright.
          if (Math.abs(rot) > Math.PI / 2) {
            v.mesh.scale.y = v.type === 'plane' ? -v.baseScale.y : v.baseScale.y; // Inverted for ship
            rot += Math.PI;
            rot = Math.atan2(Math.sin(rot), Math.cos(rot));
          } else {
            v.mesh.scale.y = v.type === 'plane' ? v.baseScale.y : -v.baseScale.y; // Inverted for ship
          }

          v.mesh.material.rotation = rot;
          v.mesh.scale.x = v.baseScale.x; 

          // Severe weather plane bobbing/turbulence (Okinawa/Tokyo route flights)
          if (weatherAlertActive && v.type === 'plane' && v.curve.v1.name === "Singapore") {
            v.mesh.position.y += Math.sin(Date.now() * 0.08) * 1.5;
            v.mesh.position.x += Math.cos(Date.now() * 0.08) * 0.8;
          }
        }
      });

      // Position 2D HTML labels relative to 3D globe coordinates
      const currentWidth = container.clientWidth;
      ports.forEach(port => {
        const pos = latLngToVector3(port.lat, port.lng, R);
        tempV.copy(pos).applyMatrix4(globeGroup.matrixWorld).project(camera);

        camDir.set(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
        worldPos.copy(pos).applyMatrix4(globeGroup.matrixWorld).sub(camera.position).normalize();
        const dot = camDir.dot(worldPos);

        if (dot < 0.35 || port.lat === undefined) {
          port.labelEl.style.display = 'none';
        } else {
          port.labelEl.style.display = 'block';
          const x = (tempV.x * 0.5 + 0.5) * currentWidth;
          const y = (tempV.y * -0.5 + 0.5) * height;
          port.labelEl.style.left = `${x}px`;
          port.labelEl.style.top = `${y - 8}px`;
        }
      });

      controls.update();
      renderer.render(scene, camera);
    }
    
    // Start WebGL
    animate();

    // 14. Responsive resize handler
    window.addEventListener('resize', () => {
      const newWidth = container.clientWidth;
      renderer.setSize(newWidth, height);
      camera.aspect = newWidth / height;
      camera.updateProjectionMatrix();
    });
    // 15. Interactive Threat Simulation Controls
    const btnSuez = document.getElementById('threatSuez');
    const btnWeather = document.getElementById('threatWeather');
    const btnShanghai = document.getElementById('threatShanghai');
    const btnReset = document.getElementById('threatReset');
    const statusEl = document.getElementById('threatStatus');

    function updateButtonStates() {
      // Suez button active style
      if (btnSuez) {
        btnSuez.style.background = suezBlockActive ? '#ef4444' : '';
        btnSuez.style.color = suezBlockActive ? '#ffffff' : '';
        btnSuez.style.borderColor = suezBlockActive ? '#ef4444' : 'rgba(220, 38, 38, 0.3)';
      }
      // Weather button active style
      if (btnWeather) {
        btnWeather.style.background = weatherAlertActive ? '#f59e0b' : '';
        btnWeather.style.color = weatherAlertActive ? '#ffffff' : '';
        btnWeather.style.borderColor = weatherAlertActive ? '#f59e0b' : 'rgba(245, 158, 11, 0.3)';
      }
      // Shanghai button active style
      if (btnShanghai) {
        btnShanghai.style.background = shanghaiCongestedActive ? '#ef4444' : '';
        btnShanghai.style.color = shanghaiCongestedActive ? '#ffffff' : '';
        btnShanghai.style.borderColor = shanghaiCongestedActive ? '#ef4444' : 'rgba(239, 68, 68, 0.3)';
      }
    }

    if (btnSuez) {
      btnSuez.addEventListener('click', () => {
        suezBlockActive = !suezBlockActive;
        updateButtonStates();

        if (suezBlockActive) {
          statusEl.innerHTML = "ALERT: Canal corridor blocked! Keel Agent executing multi-modal re-routing rules via Cape of Good Hope.";
          statusEl.style.color = "#ef4444";
          // Change Suez route line colors to red
          arcLines.forEach(line => {
            if (line.vesselType === 'ship' && (line.geometry.attributes.position.array[0] < -20 || line.geometry.attributes.position.array[0] > 10)) {
              // Suez routes or adjacent lines
              line.material.color.setHex(0xef4444);
            }
          });
          // Pulse suez beacon red
          const suezPort = ports.find(p => p.name === "Suez Canal");
          if (suezPort && suezPort.beaconMesh) suezPort.beaconMesh.material.color.setHex(0xef4444);
          const adenPort = ports.find(p => p.name === "Aden");
          if (adenPort && adenPort.beaconMesh) adenPort.beaconMesh.material.color.setHex(0xef4444);
        } else {
          statusEl.innerHTML = "Suez Canal corridor blockage cleared. Restoring active routing.";
          statusEl.style.color = "";
          // Re-trigger theme color reset
          onThemeChange(document.documentElement.getAttribute('data-theme') || 'light');
          const suezPort = ports.find(p => p.name === "Suez Canal");
          if (suezPort && suezPort.beaconMesh) suezPort.beaconMesh.material.color.setHex(0xef4444); // default red
        }
      });
    }

    if (btnWeather) {
      btnWeather.addEventListener('click', () => {
        weatherAlertActive = !weatherAlertActive;
        updateButtonStates();

        if (weatherAlertActive) {
          statusEl.innerHTML = "ALERT: Typhoon alert in East China Sea! Air corridors grounded; re-routing flights to southern corridors.";
          statusEl.style.color = "#f59e0b";
          // Change Singapore-Tokyo line to orange
          arcLines.forEach(line => {
            if (line.vesselType === 'plane') {
              line.material.color.setHex(0xf59e0b);
            }
          });
          const tokyoPort = ports.find(p => p.name === "Tokyo");
          if (tokyoPort && tokyoPort.beaconMesh) tokyoPort.beaconMesh.material.color.setHex(0xf59e0b);
        } else {
          statusEl.innerHTML = "Typhoon warning cleared. Regional air lanes operational.";
          statusEl.style.color = "";
          onThemeChange(document.documentElement.getAttribute('data-theme') || 'light');
          const tokyoPort = ports.find(p => p.name === "Tokyo");
          if (tokyoPort && tokyoPort.beaconMesh) tokyoPort.beaconMesh.material.color.setHex(0xef4444);
        }
      });
    }

    if (btnShanghai) {
      btnShanghai.addEventListener('click', () => {
        shanghaiCongestedActive = !shanghaiCongestedActive;
        updateButtonStates();

        if (shanghaiCongestedActive) {
          statusEl.innerHTML = "ALERT: Shanghai terminal congestion backlog > 120hrs. Keel Agent throttling feeder ship arrivals.";
          statusEl.style.color = "#ef4444";
          const shanghaiPort = ports.find(p => p.name === "Shanghai");
          if (shanghaiPort && shanghaiPort.beaconMesh) shanghaiPort.beaconMesh.material.color.setHex(0xb91c1c); // Dark red
        } else {
          statusEl.innerHTML = "Shanghai port container backlog cleared. Active berths normalized.";
          statusEl.style.color = "";
          const shanghaiPort = ports.find(p => p.name === "Shanghai");
          if (shanghaiPort && shanghaiPort.beaconMesh) shanghaiPort.beaconMesh.material.color.setHex(0xef4444);
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', () => {
        suezBlockActive = false;
        weatherAlertActive = false;
        shanghaiCongestedActive = false;
        updateButtonStates();
        statusEl.innerHTML = "System status: Telemetry operational. Active agent routing normal.";
        statusEl.style.color = "";
        onThemeChange(document.documentElement.getAttribute('data-theme') || 'light');
        ports.forEach(port => {
          if (port.beaconMesh) port.beaconMesh.material.color.setHex(0xef4444);
        });
      });
    }
  }

  // --- Accordion FAQ controller ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all accordions
      faqItems.forEach(el => {
        el.classList.remove('open');
        el.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        el.querySelector('.faq-panel').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
  // --- Interactive Disruption Playbook Flow Controller ---
  const flowScenarios = {
    baseline: {
      nodes: ["supplier", "carrier record", "mitigation plan"],
      steps: [
        {
          activeNode: "you",
          label: "You ask.",
          bubble: '"Keel: Scan PO-7712 inbound delivery status."',
          lines: { cToS: false, sToP: false, pToC: false, cToC: false }
        },
        {
          activeNode: "supplier",
          label: "Supplier alert.",
          bubble: '"Supplier: Delivery may be delayed by 5-7 days. We are trying to resolve this and will update soon."',
          lines: { cToS: true, sToP: false, pToC: false, cToC: false }
        },
        {
          activeNode: "port",
          label: "Keel checks.",
          bubble: '"Commitment Parser: Speculative reply detected (no date, no quantity, three hedges). Excluded from coverage."',
          lines: { cToS: true, sToP: true, pToC: false, cToC: false }
        },
        {
          activeNode: "carrier",
          label: "Resolved.",
          bubble: '"Keel Agent: Chased supplier for firm details. Re-order backup options generated."',
          lines: { cToS: true, sToP: true, pToC: true, cToC: true }
        }
      ]
    },
    phantom: {
      nodes: ["supplier", "carrier record", "mitigation plan"],
      steps: [
        {
          activeNode: "you",
          label: "You ask.",
          bubble: '"Keel: Reconcile LFP battery stock cover."',
          lines: { cToS: false, sToP: false, pToC: false, cToC: false }
        },
        {
          activeNode: "supplier",
          label: "ERP status.",
          bubble: '"ERP Record: 800 units in stock. Projected cover: 8.9 days."',
          lines: { cToS: true, sToP: false, pToC: false, cToC: false }
        },
        {
          activeNode: "port",
          label: "Keel checks.",
          bubble: '"Stock Reconciliation: Physical warehouse count shows 390. Projections imply 304. Reconciling..."',
          lines: { cToS: true, sToP: true, pToC: false, cToC: false }
        },
        {
          activeNode: "carrier",
          label: "Resolved.",
          bubble: '"Keel Agent: Usable cover is 2.7 days. Line stop avoided by triggering early re-order."',
          lines: { cToS: true, sToP: true, pToC: true, cToC: true }
        }
      ]
    },
    adversarial: {
      nodes: ["supplier", "carrier record", "mitigation plan"],
      steps: [
        {
          activeNode: "you",
          label: "You ask.",
          bubble: '"Keel: Verify shipment dispatch for RF chips."',
          lines: { cToS: false, sToP: false, pToC: false, cToC: false }
        },
        {
          activeNode: "supplier",
          label: "Supplier claim.",
          bubble: '"Supplier: The shipment has been dispatched and is on its way."',
          lines: { cToS: true, sToP: false, pToC: false, cToC: false }
        },
        {
          activeNode: "port",
          label: "Keel checks.",
          bubble: '"Claim Verifier: Carrier API records show shipping label generated but no package pickup has occurred."',
          lines: { cToS: true, sToP: true, pToC: false, cToC: false }
        },
        {
          activeNode: "carrier",
          label: "Resolved.",
          bubble: '"Keel Agent: Downgraded supplier reliability (0.88 -> 0.53) and kept sourcing alternate capacity."',
          lines: { cToS: true, sToP: true, pToC: true, cToC: true }
        }
      ]
    },
    quality: {
      nodes: ["supplier", "carrier record", "mitigation plan"],
      steps: [
        {
          activeNode: "you",
          label: "You ask.",
          bubble: '"Keel: Quote alternate parts for safety-critical assemblies."',
          lines: { cToS: false, sToP: false, pToC: false, cToC: false }
        },
        {
          activeNode: "supplier",
          label: "Supplier quotes.",
          bubble: '"Supplier A: Quotes next-day air shipping which is ₹9/unit cheaper."',
          lines: { cToS: true, sToP: false, pToC: false, cToC: false }
        },
        {
          activeNode: "port",
          label: "Keel checks.",
          bubble: '"Constraint Gate: Supplier A lacks Automotive-Grade quality certification. Rejecting cheaper quote."',
          lines: { cToS: true, sToP: true, pToC: false, cToC: false }
        },
        {
          activeNode: "carrier",
          label: "Resolved.",
          bubble: '"Keel Agent: Selected Supplier B (certified alternate). Bypassed quality trap with zero line delay."',
          lines: { cToS: true, sToP: true, pToC: true, cToC: true }
        }
      ]
    }
  };

  let currentFlowScenario = 'baseline';
  let currentFlowStep = 0;

  window.switchFlowScenario = function(scen) {
    currentFlowScenario = scen;
    currentFlowStep = 0;
    
    // Update tab button active states
    const tabIds = {
      baseline: 'flowTabBaseline',
      phantom: 'flowTabPhantom',
      adversarial: 'flowTabAdversarial',
      quality: 'flowTabQuality'
    };
    Object.keys(tabIds).forEach(key => {
      const btn = document.getElementById(tabIds[key]);
      if (btn) {
        if (key === scen) btn.classList.add('active');
        else btn.classList.remove('active');
      }
    });

    // Update right node titles dynamically
    const data = flowScenarios[scen];
    if (data) {
      const title1 = document.getElementById('nodeRight1Title');
      const title2 = document.getElementById('nodeRight2Title');
      const title3 = document.getElementById('nodeRight3Title');
      if (title1) title1.textContent = data.nodes[0];
      if (title2) title2.textContent = data.nodes[1];
      if (title3) title3.textContent = data.nodes[2];
    }

    renderFlowStep();
  };

  window.setFlowStep = function(step) {
    currentFlowStep = step;
    renderFlowStep();
  };

  window.nextFlowStep = function() {
    currentFlowStep = (currentFlowStep + 1) % 4;
    renderFlowStep();
  };

  window.prevFlowStep = function() {
    currentFlowStep = (currentFlowStep - 1 + 4) % 4;
    renderFlowStep();
  };

  function renderFlowStep() {
    const data = flowScenarios[currentFlowScenario];
    if (!data) return;
    const stepData = data.steps[currentFlowStep];
    if (!stepData) return;

    // Update speech bubble text
    const bubble = document.getElementById('flowSpeechBubble');
    if (bubble) bubble.textContent = stepData.bubble;

    // Update status dot label
    const label = document.getElementById('flowStepLabel');
    if (label) label.textContent = stepData.label;

    // Update paginator dots classes
    const dots = document.querySelectorAll('.flow-dot');
    dots.forEach((dot, idx) => {
      if (idx === currentFlowStep) dot.classList.add('active');
      else dot.classList.remove('active');
    });

    // Update SVG connection lines colors and style
    const lineCtoS = document.getElementById('lineConsoleToSupplier');
    const lineStoP = document.getElementById('lineSupplierToPort');
    const linePtoC = document.getElementById('linePortToCarrier');
    const lineCtoC = document.getElementById('lineCarrierToConsole');

    const updateLine = (line, active) => {
      if (line) {
        line.style.stroke = active ? 'var(--accent)' : 'var(--border-color)';
        line.style.strokeWidth = active ? '2.5px' : '2px';
        line.style.strokeDasharray = active ? 'none' : '6 6';
        if (active) {
          line.style.filter = 'drop-shadow(0 0 4px var(--accent))';
        } else {
          line.style.filter = 'none';
        }
      }
    };

    updateLine(lineCtoS, stepData.lines.cToS);
    updateLine(lineStoP, stepData.lines.sToP);
    updateLine(linePtoC, stepData.lines.pToC);
    updateLine(lineCtoC, stepData.lines.cToC);

    // Update isometric cube cores colors based on active node
    const resetCube = (num) => {
      const top = document.getElementById(`cube${num}CoreTop`);
      const left = document.getElementById(`cube${num}CoreLeft`);
      const right = document.getElementById(`cube${num}CoreRight`);
      if (top) top.setAttribute('fill', '#a7f3d0');
      if (left) left.setAttribute('fill', '#34d399');
      if (right) right.setAttribute('fill', '#059669');
    };
    const highlightCube = (num, colorHex, colorLeft, colorRight) => {
      const top = document.getElementById(`cube${num}CoreTop`);
      const left = document.getElementById(`cube${num}CoreLeft`);
      const right = document.getElementById(`cube${num}CoreRight`);
      if (top) top.setAttribute('fill', colorHex);
      if (left) left.setAttribute('fill', colorLeft);
      if (right) right.setAttribute('fill', colorRight);
    };

    resetCube(1);
    resetCube(2);
    resetCube(3);

    if (stepData.activeNode === 'supplier') {
      highlightCube(1, '#fde047', '#eab308', '#ca8a04'); // Yellow highlight
    } else if (stepData.activeNode === 'port') {
      highlightCube(2, '#fde047', '#eab308', '#ca8a04');
    } else if (stepData.activeNode === 'carrier') {
      highlightCube(3, '#fde047', '#eab308', '#ca8a04');
    }
  }

  // Initialize flow step
  if (document.getElementById('flowSpeechBubble')) {
    switchFlowScenario('typhoon');
  }
});
