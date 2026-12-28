(function () {
  const container = document.getElementById('hero-3d-canvas');
  if (!container || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();

  const width = container.clientWidth || 440;
  const height = container.clientHeight || 440;
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
  // Kamera dimundurkan agar seluruh 3 orbit tidak terpotong
  camera.position.z = 7.2;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const planetGroup = new THREE.Group();
  scene.add(planetGroup);

  // Pencahayaan
  const ambientLight = new THREE.AmbientLight(0x38bdf8, 0.85);
  scene.add(ambientLight);

  const mainLight = new THREE.PointLight(0x7dd3fc, 2.2, 50);
  mainLight.position.set(5, 4, 6);
  scene.add(mainLight);

  const rimLight = new THREE.PointLight(0x2563eb, 2.0, 50);
  rimLight.position.set(-5, -3, -4);
  scene.add(rimLight);

  // Fungsi pembuat Sprite Logo WiFi
  function createWifiSprite() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 128, 128);
    ctx.strokeStyle = '#7dd3fc';
    ctx.fillStyle = '#e0f2fe';
    ctx.lineCap = 'round';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 16;

    // 3 lengkungan sinyal WiFi
    const radii = [22, 38, 54];
    ctx.lineWidth = 8;
    radii.forEach((r) => {
      ctx.beginPath();
      ctx.arc(64, 88, r, Math.PI * 1.25, Math.PI * 1.75);
      ctx.stroke();
    });

    // Titik tengah bawah WiFi
    ctx.beginPath();
    ctx.arc(64, 92, 7, 0, Math.PI * 2);
    ctx.fill();

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(0.62, 0.62, 1);
    return sprite;
  }

  // Fungsi pembuat Sprite Tulisan "TKJ"
  function createTextSprite(text) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 256, 128);
    // Pill background tipis biar makin jelas
    ctx.fillStyle = 'rgba(10, 18, 38, 0.85)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(48, 32, 160, 64, 32);
    ctx.fill();
    ctx.stroke();

    // Teks TKJ
    ctx.font = '800 42px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText(text, 128, 66);

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(1.05, 0.52, 1);
    return sprite;
  }

  // Fungsi pembuat model Satelit 3D sederhana
  function createSatelliteModel() {
    const sat = new THREE.Group();

    const bodyMat = new THREE.MeshPhongMaterial({
      color: 0xe0f2fe,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.45,
      shininess: 100,
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.2), bodyMat);
    sat.add(body);

    const panelMat = new THREE.MeshPhongMaterial({
      color: 0x0ea5e9,
      emissive: 0x2563eb,
      emissiveIntensity: 0.7,
      shininess: 90,
    });
    const leftWing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.14), panelMat);
    leftWing.position.x = -0.26;
    sat.add(leftWing);

    const rightWing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.14), panelMat);
    rightWing.position.x = 0.26;
    sat.add(rightWing);

    return sat;
  }

  // 1. Inti Bola Planet
  const coreGeo = new THREE.SphereGeometry(1.38, 48, 48);
  const coreMat = new THREE.MeshPhongMaterial({
    color: 0x061530,
    emissive: 0x082f49,
    emissiveIntensity: 0.65,
    shininess: 80,
    transparent: true,
    opacity: 0.92,
  });
  planetGroup.add(new THREE.Mesh(coreGeo, coreMat));

  // 2. Jaring Wireframe di Atas Planet
  const wireGeo = new THREE.SphereGeometry(1.4, 24, 18);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.3,
  });
  planetGroup.add(new THREE.Mesh(wireGeo, wireMat));

  // 3. Titik-Titik Node Jaringan
  const nodesCount = 120;
  const nodesGeo = new THREE.BufferGeometry();
  const nodesPos = new Float32Array(nodesCount * 3);
  for (let i = 0; i < nodesCount; i++) {
    const phi = Math.acos(-1 + (2 * i) / nodesCount);
    const theta = Math.sqrt(nodesCount * Math.PI) * phi;
    const r = 1.42;
    nodesPos[i * 3] = r * Math.cos(theta) * Math.sin(phi);
    nodesPos[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
    nodesPos[i * 3 + 2] = r * Math.cos(phi);
  }
  nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodesPos, 3));
  const nodesMat = new THREE.PointsMaterial({
    color: 0x7dd3fc,
    size: 0.055,
    transparent: true,
    opacity: 0.95,
  });
  planetGroup.add(new THREE.Points(nodesGeo, nodesMat));

  // 4. Atmosfer Glow
  const atmoGeo = new THREE.SphereGeometry(1.54, 32, 32);
  const atmoMat = new THREE.MeshBasicMaterial({
    color: 0x0ea5e9,
    transparent: true,
    opacity: 0.08,
    side: THREE.BackSide,
  });
  planetGroup.add(new THREE.Mesh(atmoGeo, atmoMat));

  // 5. ORBIT 1 — Satelit 3D
  const orbit1Group = new THREE.Group();
  orbit1Group.rotation.x = Math.PI * 0.36;
  orbit1Group.rotation.y = Math.PI * 0.14;
  planetGroup.add(orbit1Group);

  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.92, 0.012, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
  );
  orbit1Group.add(ring1);

  const satModel = createSatelliteModel();
  satModel.position.set(1.92, 0, 0);
  orbit1Group.add(satModel);

  // 6. ORBIT 2 — Logo WiFi
  const orbit2Group = new THREE.Group();
  orbit2Group.rotation.x = Math.PI * -0.3;
  orbit2Group.rotation.y = Math.PI * -0.18;
  planetGroup.add(orbit2Group);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.24, 0.01, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.45 })
  );
  orbit2Group.add(ring2);

  const wifiSprite = createWifiSprite();
  wifiSprite.position.set(-2.24, 0, 0);
  orbit2Group.add(wifiSprite);

  // 7. ORBIT 3 (Baru) — Tulisan "TKJ"
  const orbit3Group = new THREE.Group();
  orbit3Group.rotation.x = Math.PI * 0.12;
  orbit3Group.rotation.y = Math.PI * -0.38;
  planetGroup.add(orbit3Group);

  const ring3 = new THREE.Mesh(
    new THREE.TorusGeometry(2.52, 0.008, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
  );
  orbit3Group.add(ring3);

  const tkjSprite = createTextSprite('TKJ');
  tkjSprite.position.set(0, 2.52, 0);
  orbit3Group.add(tkjSprite);

  // Interaksi Drag untuk Memutar Planet
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let velX = 0;
  let velY = 0;

  const onStart = (x, y) => {
    isDragging = true;
    prevX = x;
    prevY = y;
  };
  const onMove = (x, y) => {
    if (!isDragging) return;
    const dx = x - prevX;
    const dy = y - prevY;
    planetGroup.rotation.y += dx * 0.009;
    planetGroup.rotation.x += dy * 0.009;
    velX = dx * 0.0008;
    velY = dy * 0.0008;
    prevX = x;
    prevY = y;
  };
  const onEnd = () => {
    isDragging = false;
  };

  container.addEventListener('mousedown', (e) => onStart(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
  window.addEventListener('mouseup', onEnd);

  container.addEventListener('touchstart', (e) => onStart(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  container.addEventListener('touchmove', (e) => onMove(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  container.addEventListener('touchend', onEnd);

  // Responsif Resize
  window.addEventListener('resize', () => {
    const w = container.clientWidth || 440;
    const h = container.clientHeight || 440;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Loop Animasi
  function animate() {
    requestAnimationFrame(animate);

    if (!isDragging) {
      planetGroup.rotation.y += 0.003 + velX;
      planetGroup.rotation.x += velY;
      velX *= 0.94;
      velY *= 0.94;
    }

    orbit1Group.rotation.z += 0.013;
    orbit2Group.rotation.z -= 0.01;
    orbit3Group.rotation.z += 0.007;

    satModel.rotation.y += 0.03;

    renderer.render(scene, camera);
  }
  animate();
})();