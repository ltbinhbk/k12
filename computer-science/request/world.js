import * as THREE from "./three.min.js";
import { laptop, server, database } from "./devices.js";
import { diagramCamera } from "./cameras.js";
import { packetAt } from "./state.js";

const layouts = [
  [],
  [[0, 0]],
  [[-1.84, 1.84], [1.84, -1.84]],
  [[-3.7, 1.3], [0.95, 0.95], [1.7, -3.3]],
];

function grid() {
  const geometry = new THREE.BufferGeometry();
  const vertices = [];
  const colors = [];
  const color = new THREE.Color("#927c60");
  for (let i = -36; i <= 36; i++) {
    for (let j = -36; j < 36; j++) {
      for (const swap of [true, false]) {
        for (const k of [j, j + 1]) {
          const distance = Math.hypot(i, k);
          vertices.push((swap ? i : k) * 0.39, 0, (swap ? k : i) * 0.39);
          colors.push(color.r, color.g, color.b, Math.max(0, 1 - distance / 30) * 0.23);
        }
      }
    }
  }
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 4));
  return new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
}

function wire() {
  const material = new THREE.MeshBasicMaterial();
  const track = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 1, 10), material);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.093, 0.21, 12), material);
  const up = new THREE.Vector3(0, 1, 0);
  const start = new THREE.Vector3();
  const end = new THREE.Vector3();
  function connect(a, b, dark) {
    material.color.set(dark ? "#e4d9cd" : "#30281e");
    const dir = new THREE.Vector3().subVectors(b, a).normalize();
    const inset = 1.26 / Math.max(Math.abs(dir.x), Math.abs(dir.z));
    start.copy(a).addScaledVector(dir, inset);
    end.copy(b).addScaledVector(dir, -inset);
    start.y = end.y = 0.22;
    track.scale.y = start.distanceTo(end);
    track.position.lerpVectors(start, end, 0.5);
    track.quaternion.setFromUnitVectors(up, dir);
    tip.position.copy(end).addScaledVector(dir, -0.13);
    tip.quaternion.copy(track.quaternion);
  }
  return { track, tip, connect, start, end };
}

export function mountWorld(canvas, labels) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const { camera, fit, pin } = diagramCamera();
  const scene = new THREE.Scene();
  const sunlight = new THREE.DirectionalLight("#fff7eb", 1.85);
  sunlight.position.set(4, 10, 3);
  sunlight.castShadow = true;
  Object.assign(sunlight.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
  sunlight.shadow.mapSize.set(1024, 1024);
  sunlight.shadow.normalBias = 0.012;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(32, 32), new THREE.ShadowMaterial({ opacity: 0.14 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.012;
  floor.receiveShadow = true;
  scene.add(new THREE.HemisphereLight("#fffdf9", "#e2d6cf", 1.7), sunlight, floor, grid());

  const pc = laptop();
  const rack = server();
  const devices = [pc, rack, database()];
  devices.forEach(device => scene.add(device.group));
  const wires = [wire(), wire()];
  wires.forEach(line => scene.add(line.track, line.tip));
  const packet = new THREE.Mesh(new THREE.SphereGeometry(0.145, 24, 16), new THREE.MeshStandardMaterial());
  const outline = new THREE.Mesh(new THREE.SphereGeometry(0.169, 24, 16),
    new THREE.MeshBasicMaterial({ color: "#31281f", side: THREE.BackSide }));
  packet.add(outline);
  packet.castShadow = true;
  scene.add(packet);

  let config;
  let elapsed = 0;
  let lastTime = 0;
  let frame;
  let moving = false;
  const origins = devices.map(() => new THREE.Vector3());
  const target = new THREE.Vector3();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function layout() {
    if (!config || !canvas.clientWidth || !canvas.clientHeight) return;
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    fit(canvas.clientWidth, canvas.clientHeight, config.nodes);
    placeDevices();
    draw();
  }

  function placeDevices() {
    const { nodes, dark } = config;
    const progress = moving ? 1 - Math.pow(1 - Math.min(1, elapsed / 0.36), 3) : 1;
    devices.forEach(({ group }, i) => {
      group.visible = i < nodes;
      if (!group.visible) return;
      const [x, z] = layouts[nodes][i];
      group.position.lerpVectors(origins[i], target.set(x, 0, z), progress);
      pin(labels[i], group.position, -1.36);
    });
    pin(labels[3], pc.group.position, 2.73);
    wires.forEach((line, i) => {
      line.track.visible = i + 1 < nodes;
      if (line.track.visible) {
        line.connect(devices[i].group.position, devices[i + 1].group.position, dark);
      }
    });
    moving = progress < 1;
  }

  function draw() {
    const { phase } = config;
    const travel = packetAt(config, elapsed);
    const confirmed = travel?.confirmed || phase === "render";
    pc.banner.material.color.set(confirmed ? "#b1dc91" : "#c6b2ed");
    if (config.registration) {
      const status = confirmed ? "Đã đăng ký" : config.address;
      if (labels[3].textContent !== status) labels[3].textContent = status;
      labels[3].toggleAttribute("data-confirmed", confirmed);
    }
    pc.cursor.visible = phase === "open" && Math.cos(elapsed * 4.5) > -0.35;
    pc.lid.rotation.x = -0.12 + 0.025 * Math.sin(2 * elapsed);
    rack.leds.forEach((led, i) => led.material.emissive.set(Math.sin(elapsed * 5 + i) > 0 ? "#61e646" : "#133823"));
    packet.visible = !moving && travel !== null && !travel.confirmed;
    wires.forEach(line => { line.tip.visible = false; });
    if (packet.visible) {
      const { from: a, to: b, fraction } = travel;
      const line = wires[Math.min(a, b)];
      const forward = a < b;
      const start = forward ? line.start : line.end;
      const end = forward ? line.end : line.start;
      line.tip.visible = true;
      line.tip.position.lerpVectors(end, start, 0.13 / start.distanceTo(end));
      line.tip.quaternion.copy(line.track.quaternion);
      if (!forward) line.tip.rotateX(Math.PI);
      packet.position.lerpVectors(start, end, fraction);
      packet.position.y += 0.13 * Math.sin(fraction * Math.PI);
      packet.material.color.set(forward ? "#f49a41" : "#75cb63");
    }
    renderer.render(scene, camera);
  }

  function tick(now) {
    if (lastTime) elapsed += Math.min(0.08, (now - lastTime) / 1000);
    lastTime = now;
    if (moving) placeDevices();
    draw();
    frame = requestAnimationFrame(tick);
  }

  const observer = new ResizeObserver(layout);
  observer.observe(canvas);
  return {
    update(next) {
      cancelAnimationFrame(frame);
      if (next.key !== config?.key) {
        elapsed = 0;
        moving = Boolean(config && next.running && !reducedMotion.matches && next.nodes !== config.nodes);
        devices.forEach(({ group }, i) => {
          if (i >= next.nodes) return;
          const [x, z] = layouts[next.nodes][i];
          if (i < config?.nodes) origins[i].copy(group.position);
          else origins[i].set(x, -0.5, z);
        });
      }
      if (!next.running) moving = false;
      lastTime = 0;
      config = next;
      layout();
      if (next.running) frame = requestAnimationFrame(tick);
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene.traverse(object => {
        object.geometry?.dispose();
        object.material?.dispose();
        if (object.isInstancedMesh) object.dispose();
      });
      sunlight.shadow.dispose();
      renderer.dispose();
    },
  };
}
