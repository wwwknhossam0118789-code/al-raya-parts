// Interactive 3D Industrial Mechanical Scene for Al Raya Hero Section
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("hero-3d-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 16;
  camera.position.x = -3;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Industrial Mechanical Group (Hydraulic Piston + Precision Gear Assembly)
  const mechGroup = new THREE.Group();
  scene.add(mechGroup);

  const orangeWire = new THREE.MeshStandardMaterial({
    color: 0xff7900,
    metalness: 0.7,
    roughness: 0.25,
    wireframe: true
  });

  const steelSolid = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.85,
    roughness: 0.2
  });

  const navyAccent = new THREE.MeshStandardMaterial({
    color: 0x123d73,
    metalness: 0.75,
    roughness: 0.3
  });

  // Outer Precision Gear Ring
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.32, 16, 48), orangeWire);
  mechGroup.add(outerRing);

  // Inner Structural Ring
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.45, 16, 36), steelSolid);
  mechGroup.add(innerRing);

  // Gear Teeth Blocks
  const teethGroup = new THREE.Group();
  const toothGeo = new THREE.BoxGeometry(0.55, 0.9, 0.6);
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const tooth = new THREE.Mesh(toothGeo, i % 2 === 0 ? orangeWire : navyAccent);
    tooth.position.set(Math.cos(angle) * 4.5, Math.sin(angle) * 4.5, 0);
    tooth.rotation.z = angle + Math.PI / 2;
    teethGroup.add(tooth);
  }
  mechGroup.add(teethGroup);

  // Central Hydraulic Shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 7, 24), steelSolid);
  shaft.rotation.x = Math.PI / 2;
  mechGroup.add(shaft);

  // Floating Industrial Spark Particles
  const particlesGeo = new THREE.BufferGeometry();
  const count = 180;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 32;
  }
  particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particlesMat = new THREE.PointsMaterial({ color: 0xff7900, size: 0.12, transparent: true, opacity: 0.7 });
  const particles = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particles);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xff7900, 2.2);
  dirLight.position.set(8, 10, 10);
  scene.add(dirLight);

  const blueLight = new THREE.PointLight(0x3a5f97, 2, 25);
  blueLight.position.set(-8, -6, 8);
  scene.add(blueLight);

  // Mouse Parallax Interaction
  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Animation Loop
  const animate = () => {
    requestAnimationFrame(animate);
    outerRing.rotation.z += 0.004;
    teethGroup.rotation.z -= 0.004;
    innerRing.rotation.x += 0.006;

    mechGroup.rotation.y += (mouseX * 0.45 - mechGroup.rotation.y) * 0.05;
    mechGroup.rotation.x += (-mouseY * 0.35 - mechGroup.rotation.x) * 0.05;

    particles.rotation.y += 0.001;
    renderer.render(scene, camera);
  };
  animate();
});
