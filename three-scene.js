// standard Three.js setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg-canvas'), alpha: true, antialias: true });

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

// Add particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000;
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 100;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
// material
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.1,
    color: 0x8a2be2, // Purple
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Add rotating wireframe spheres
const group = new THREE.Group();

const sphereGeometry1 = new THREE.IcosahedronGeometry(15, 2);
const sphereMaterial1 = new THREE.MeshBasicMaterial({
    color: 0x00d2ff,
    wireframe: true,
    transparent: true,
    opacity: 0.15
});
const sphere1 = new THREE.Mesh(sphereGeometry1, sphereMaterial1);
group.add(sphere1);

const sphereGeometry2 = new THREE.IcosahedronGeometry(20, 1);
const sphereMaterial2 = new THREE.MeshBasicMaterial({
    color: 0x8a2be2,
    wireframe: true,
    transparent: true,
    opacity: 0.08
});
const sphere2 = new THREE.Mesh(sphereGeometry2, sphereMaterial2);
group.add(sphere2);

scene.add(group);

// Subtly move camera on mouse move
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();

    // Rotate spheres softly
    sphere1.rotation.x += 0.001;
    sphere1.rotation.y += 0.001;
    
    sphere2.rotation.x -= 0.0005;
    sphere2.rotation.y -= 0.0008;

    // Constantly rotate particles
    particlesMesh.rotation.y += 0.0005;

    // React to mouse
    group.rotation.x += (mouseY * 0.2 - group.rotation.x) * 0.05;
    group.rotation.y += (mouseX * 0.2 - group.rotation.y) * 0.05;

    particlesMesh.rotation.x += (mouseY * 0.1 - particlesMesh.rotation.x) * 0.05;

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
