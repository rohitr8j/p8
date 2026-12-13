import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Three.js Indian Pop-Art / "Jadi Buti" Geometric Botanical Scene
 * - Crisp flat-shaded two-tone 7-point cannabis leaves (#64dd17 / #00b84c)
 * - 8-petal truck-art marigold/lotus rosettes (#ffdd1a, #eb2f42, #00b49d)
 * - Deep Royal Indigo (#283384) backdrop
 * - Dormant while gated; blooms outward and rotates with mouse parallax
 *   the moment the user confirms 21+.
 */
export default function ThreeCanvas({ active }) {
  const mountRef = useRef(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const getSize = () => ({
      w: container.clientWidth || window.innerWidth,
      h: container.clientHeight || 640,
    });
    const { w, h } = getSize();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x283384);

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Helper: Build a crisp two-tone flat geometric 7-point cannabis leaf
    const createGeometricLeaf = (scale = 1) => {
      const group = new THREE.Group();
      const matLight = new THREE.MeshBasicMaterial({
        color: 0x76e035,
        side: THREE.DoubleSide,
      });
      const matDark = new THREE.MeshBasicMaterial({
        color: 0x00b84c,
        side: THREE.DoubleSide,
      });

      const leaflets = [
        { angle: 0, len: 2.3, wid: 0.34 },
        { angle: 0.46, len: 1.95, wid: 0.29 },
        { angle: -0.46, len: 1.95, wid: 0.29 },
        { angle: 0.96, len: 1.48, wid: 0.23 },
        { angle: -0.96, len: 1.48, wid: 0.23 },
        { angle: 1.48, len: 0.95, wid: 0.17 },
        { angle: -1.48, len: 0.95, wid: 0.17 },
      ];

      leaflets.forEach(({ angle, len, wid }) => {
        const sub = new THREE.Group();

        // Left bright half
        const leftShape = new THREE.Shape();
        leftShape.moveTo(0, 0);
        leftShape.lineTo(-wid, len * 0.42);
        leftShape.lineTo(0, len);
        leftShape.closePath();

        // Right darker emerald half
        const rightShape = new THREE.Shape();
        rightShape.moveTo(0, 0);
        rightShape.lineTo(0, len);
        rightShape.lineTo(wid, len * 0.42);
        rightShape.closePath();

        const leftMesh = new THREE.Mesh(
          new THREE.ShapeGeometry(leftShape),
          matLight
        );
        const rightMesh = new THREE.Mesh(
          new THREE.ShapeGeometry(rightShape),
          matDark
        );

        sub.add(leftMesh, rightMesh);
        sub.rotation.z = angle;
        group.add(sub);
      });

      group.scale.setScalar(scale);
      return group;
    };

    // Helper: Build an 8-petal Indian Truck-Art Marigold/Lotus Rosette
    const createRosette = (scale = 1) => {
      const group = new THREE.Group();

      const yellowMat = new THREE.MeshBasicMaterial({
        color: 0xffdd1a,
        side: THREE.DoubleSide,
      });
      const redMat = new THREE.MeshBasicMaterial({
        color: 0xe61e37,
        side: THREE.DoubleSide,
      });
      const tealMat = new THREE.MeshBasicMaterial({
        color: 0x00b49d,
        side: THREE.DoubleSide,
      });
      const darkMat = new THREE.MeshBasicMaterial({
        color: 0x283384,
        side: THREE.DoubleSide,
      });

      // 8 outer yellow petals + inner red/teal alternating petals
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const pOuter = new THREE.Shape();
        pOuter.moveTo(-0.22, 0.45);
        pOuter.lineTo(0, 1.05);
        pOuter.lineTo(0.22, 0.45);
        pOuter.closePath();
        const outerMesh = new THREE.Mesh(
          new THREE.ShapeGeometry(pOuter),
          yellowMat
        );
        outerMesh.rotation.z = a;
        group.add(outerMesh);

        const pInner = new THREE.Shape();
        pInner.moveTo(-0.14, 0.48);
        pInner.lineTo(0, 0.88);
        pInner.lineTo(0.14, 0.48);
        pInner.closePath();
        const innerMesh = new THREE.Mesh(
          new THREE.ShapeGeometry(pInner),
          i % 2 === 0 ? redMat : tealMat
        );
        innerMesh.rotation.z = a;
        innerMesh.position.z = 0.01;
        group.add(innerMesh);
      }

      // Concentric truck-art center circles
      const c1 = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), tealMat);
      c1.position.z = 0.02;
      const c2 = new THREE.Mesh(new THREE.CircleGeometry(0.32, 24), redMat);
      c2.position.z = 0.03;
      const c3 = new THREE.Mesh(new THREE.CircleGeometry(0.15, 24), yellowMat);
      c3.position.z = 0.04;
      const c4 = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), darkMat);
      c4.position.z = 0.05;

      group.add(c1, c2, c3, c4);
      group.scale.setScalar(scale);
      return group;
    };

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Four Giant Corner Framing Leaves (matching screenshot #1)
    const cornerConfigs = [
      { x: -8.6, y: 4.5, z: -1.0, rot: -2.45, scale: 1.85 },
      { x: 8.6, y: 4.5, z: -1.0, rot: 2.45, scale: 1.85 },
      { x: -8.6, y: -4.6, z: -1.0, rot: -0.68, scale: 1.85 },
      { x: 8.6, y: -4.6, z: -1.0, rot: 0.68, scale: 1.85 },
      { x: -9.4, y: 0.0, z: -1.5, rot: -1.57, scale: 1.25 },
      { x: 9.4, y: 0.0, z: -1.5, rot: 1.57, scale: 1.25 },
    ];

    const cornerLeaves = cornerConfigs.map((cfg, idx) => {
      const leaf = createGeometricLeaf(cfg.scale);
      leaf.position.set(cfg.x, cfg.y, cfg.z);
      leaf.rotation.z = cfg.rot;
      leaf.userData = { ...cfg, phase: idx * 0.9 };
      masterGroup.add(leaf);
      return leaf;
    });

    // 2. Midground Orbiting Leaves (crisp flat pop-art accents around the title)
    const floatingLeafConfigs = [
      { x: -5.4, y: 3.1, z: -2.4, scale: 0.52, rot: -0.4, speed: 0.32 },
      { x: 5.5, y: 3.0, z: -2.4, scale: 0.52, rot: 0.5, speed: -0.28 },
      { x: -6.1, y: -2.4, z: -2.2, scale: 0.58, rot: -1.1, speed: 0.25 },
      { x: 6.1, y: -2.3, z: -2.2, scale: 0.58, rot: 1.1, speed: -0.3 },
      { x: -3.2, y: 3.8, z: -3.2, scale: 0.42, rot: 0.2, speed: 0.36 },
      { x: 3.3, y: -3.7, z: -3.2, scale: 0.45, rot: -0.3, speed: -0.34 },
      { x: -3.8, y: -3.6, z: -3.0, scale: 0.44, rot: 0.8, speed: 0.28 },
      { x: 3.6, y: 3.7, z: -3.0, scale: 0.42, rot: -0.7, speed: -0.26 },
    ];

    const floatingLeaves = floatingLeafConfigs.map((cfg, idx) => {
      const leaf = createGeometricLeaf(cfg.scale);
      leaf.position.set(cfg.x, cfg.y, cfg.z);
      leaf.rotation.z = cfg.rot;
      leaf.userData = { ...cfg, phase: idx * 1.1 };
      masterGroup.add(leaf);
      return leaf;
    });

    // 3. Spinning Truck-Art Marigold Rosettes (top-center, bottom-center, and flanks)
    const rosetteConfigs = [
      { x: 0, y: 3.35, z: -0.6, scale: 0.88, speed: 0.45 },
      { x: 0, y: -3.35, z: -0.6, scale: 0.88, speed: -0.45 },
      { x: -6.6, y: 0.2, z: -1.8, scale: 0.62, speed: 0.55 },
      { x: 6.6, y: 0.2, z: -1.8, scale: 0.62, speed: -0.55 },
    ];

    const rosettes = rosetteConfigs.map((cfg) => {
      const r = createRosette(cfg.scale);
      r.position.set(cfg.x, cfg.y, cfg.z);
      r.userData = { ...cfg };
      masterGroup.add(r);
      return r;
    });

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMouseMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      const next = getSize();
      camera.aspect = next.w / next.h;
      camera.updateProjectionMatrix();
      renderer.setSize(next.w, next.h);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let reveal = 0;
    let burst = 0;
    let wasActive = activeRef.current;
    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const isNowActive = activeRef.current;

      if (!wasActive && isNowActive) {
        burst = 1.0;
      }
      wasActive = isNowActive;

      const targetReveal = isNowActive ? 1.0 : 0.0;
      reveal += (targetReveal - reveal) * Math.min(dt * 2.4, 1.0);
      burst = Math.max(0, burst - dt * 0.8);

      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      // Camera zooms in subtly when 21+ is confirmed
      camera.position.z = THREE.MathUtils.lerp(18.5, 13.6, reveal);
      camera.position.x = mouse.x * 0.65 * reveal;
      camera.position.y = mouse.y * 0.4 * reveal;
      camera.lookAt(0, 0, 0);

      // Corner leaves unfurl from edges + gentle rhythmic sway
      cornerLeaves.forEach((leaf) => {
        const d = leaf.userData;
        const spread = THREE.MathUtils.lerp(1.45, 1.0, reveal);
        leaf.position.x = d.x * spread;
        leaf.position.y = d.y * spread;
        leaf.rotation.z =
          d.rot + Math.sin(elapsed * 1.15 + d.phase) * 0.07 * reveal;
      });

      // Floating leaves spin & drift playfully
      floatingLeaves.forEach((leaf) => {
        const d = leaf.userData;
        const popScale = d.scale * THREE.MathUtils.lerp(0.2, 1.0, reveal);
        leaf.scale.setScalar(popScale);
        leaf.rotation.z += dt * (d.speed + burst * 2.0) * reveal;
        leaf.position.y = d.y + Math.sin(elapsed * 1.3 + d.phase) * 0.22 * reveal;
      });

      // Truck-art marigold rosettes spin continuously once active
      rosettes.forEach((r) => {
        const d = r.userData;
        r.scale.setScalar(d.scale * (0.4 + 0.6 * reveal + burst * 0.25));
        r.rotation.z += dt * (d.speed + burst * 3.0) * (0.15 + 0.85 * reveal);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="hero-webgl" aria-hidden="true" />;
}
