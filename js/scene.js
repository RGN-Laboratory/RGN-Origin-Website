// Classic script with a dynamic import, so index.html also works when opened from disk.
(async () => {
  try {
    const T = await import(
      "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
    );
    const canvas = document.getElementById("scene");
    const renderer = new T.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 12;
    const core = new T.Group();
    scene.add(core);
    const line = (o) =>
      new T.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: o,
      });
    core.add(
      new T.LineSegments(
        new T.WireframeGeometry(new T.IcosahedronGeometry(2.6, 1)),
        line(0.14),
      ),
    );
    [3.4, 4.1, 4.8].forEach((r, i) => {
      const pts = new T.EllipseCurve(0, 0, r, r).getPoints(128);
      const ring = new T.LineLoop(
        new T.BufferGeometry().setFromPoints(pts),
        line(0.3 - i * 0.07),
      );
      ring.rotation.set(1 + i * 0.5, i * 0.7, 0);
      core.add(ring);
    });
    const knot = [];
    for (let i = 0; i <= 600; i++) {
      const t = (i / 600) * Math.PI * 2;
      knot.push(
        new T.Vector3(
          Math.sin(3 * t) * 3,
          Math.sin(4 * t) * 3,
          Math.cos(5 * t) * 2,
        ),
      );
    }
    core.add(
      new T.Line(new T.BufferGeometry().setFromPoints(knot), line(0.12)),
    );
    const grid = new T.GridHelper(60, 40, 0x333333, 0x222222);
    grid.position.y = -5;
    scene.add(grid);
    const pos = new Float32Array(2400);
    for (let i = 0; i < 2400; i++) pos[i] = (Math.random() - 0.5) * 30;
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(pos, 3));
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { t: { value: 0 } },
      vertexShader:
        "uniform float t;void main(){vec3 p=position;p.y+=sin(t*.4+p.x)*.3;vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=30./-m.z;gl_Position=projectionMatrix*m;}",
      fragmentShader:
        "void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(1.,1.,1.,.55);}",
    });
    scene.add(new T.Points(geo, mat));
    let mx = 0,
      my = 0,
      visible = true;
    addEventListener("pointermove", (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    });
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    function draw(ms = 0) {
      const t = ms / 1000;
      mat.uniforms.t.value = t;
      core.rotation.set(t * 0.05, t * 0.08 + scrollY * 0.001, 0);
      camera.position.x += (mx * 2 - camera.position.x) * 0.04;
      camera.position.y += (-my * 2 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }
    function size() {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      core.position.x = w > 900 ? 3.2 : 0;
      core.position.y = w > 900 ? 0.6 : 1.5;
      draw();
    }
    addEventListener("resize", size);
    size();
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(
      canvas,
    );
    if (!still) renderer.setAnimationLoop((ms) => visible && draw(ms));
  } catch (e) {
    console.warn("3D scene unavailable; showing the static emblem.", e);
  }
})();
