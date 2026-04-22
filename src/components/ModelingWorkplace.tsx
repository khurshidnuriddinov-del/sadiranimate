import { useRef, useEffect, useState, useCallback } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { useI18n } from "../lib/i18n";

type {t.modelingUi.transform}Mode = "translate" | "rotate" | "scale";

interface SceneObject {
  id: string;
  mesh: THREE.Mesh;
  name: string;
  type: string;
}

export function ModelingWorkplace() {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());

  const [objects, setObjects] = useState<SceneObject[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [transformMode, set{t.modelingUi.transform}Mode] = useState<{t.modelingUi.transform}Mode>("translate");
  const [materialColor, setMaterialColor] = useState("#c8956c");
  const [gridVisible, setGridVisible] = useState(true);
  const outlineRef = useRef<THREE.LineSegments | null>(null);

  // Initialize Three.js scene
  useEffect(() => {
    if (!canvasRef.current) return;

    const container = canvasRef.current;
    const w = container.clientWidth;
    const h = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5efe6);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000);
    camera.position.set(5, 4, 5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2;
    controls.maxDistance = 30;
    controlsRef.current = controls;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
    dirLight.position.set(5, 8, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xffe8d6, 0.3);
    fillLight.position.set(-3, 4, -3);
    scene.add(fillLight);

    // Grid
    const grid = new THREE.GridHelper(20, 20, 0xddd0c0, 0xe8dece);
    grid.name = "__grid";
    scene.add(grid);

    // Ground plane for shadows
    const groundGeo = new THREE.PlaneGeometry(20, 20);
    const groundMat = new THREE.ShadowMaterial({ opacity: 0.08 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    ground.name = "__ground";
    scene.add(ground);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  // Toggle grid
  useEffect(() => {
    if (!sceneRef.current) return;
    const grid = sceneRef.current.getObjectByName("__grid");
    if (grid) grid.visible = gridVisible;
  }, [gridVisible]);

  // Selection outline
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    // Remove old outline
    if (outlineRef.current) {
      scene.remove(outlineRef.current);
      outlineRef.current.geometry.dispose();
      (outlineRef.current.material as THREE.Material).dispose();
      outlineRef.current = null;
    }

    if (!selectedId) return;
    const obj = objects.find((o) => o.id === selectedId);
    if (!obj) return;

    const edges = new THREE.EdgesGeometry(obj.mesh.geometry);
    const line = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: 0xc8956c, linewidth: 2 })
    );
    line.position.copy(obj.mesh.position);
    line.rotation.copy(obj.mesh.rotation);
    line.scale.copy(obj.mesh.scale);
    line.name = "__outline";
    scene.add(line);
    outlineRef.current = line;
  }, [selectedId, objects]);

  // Sync outline with selected object transforms
  useEffect(() => {
    if (!outlineRef.current || !selectedId) return;
    const obj = objects.find((o) => o.id === selectedId);
    if (!obj) return;
    const interval = setInterval(() => {
      if (outlineRef.current && obj.mesh) {
        outlineRef.current.position.copy(obj.mesh.position);
        outlineRef.current.rotation.copy(obj.mesh.rotation);
        outlineRef.current.scale.copy(obj.mesh.scale);
      }
    }, 16);
    return () => clearInterval(interval);
  }, [selectedId, objects]);

  // Click to select
  const handleCanvasClick = useCallback(
    (e: React.MouseEvent) => {
      if (!canvasRef.current || !cameraRef.current || !sceneRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
      const meshes = objects.map((o) => o.mesh);
      const intersects = raycasterRef.current.intersectObjects(meshes);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        const found = objects.find((o) => o.mesh === hit);
        if (found) setSelectedId(found.id);
      } else {
        setSelectedId(null);
      }
    },
    [objects]
  );

  // Add object
  const addObject = useCallback(
    (type: string) => {
      if (!sceneRef.current) return;
      let geometry: THREE.BufferGeometry;
      switch (type) {
        case "cylinder":
          geometry = new THREE.CylinderGeometry(0.5, 0.5, 1.5, 32);
          break;
        case "sphere":
          geometry = new THREE.SphereGeometry(0.6, 32, 32);
          break;
        case "plane":
          geometry = new THREE.PlaneGeometry(2, 2);
          break;
        case "torus":
          geometry = new THREE.TorusGeometry(0.5, 0.2, 16, 48);
          break;
        case "cone":
          geometry = new THREE.ConeGeometry(0.5, 1.2, 32);
          break;
        default:
          geometry = new THREE.BoxGeometry(1, 1, 1);
      }

      const material = new THREE.MeshStandardMaterial({
        color: materialColor,
        roughness: 0.5,
        metalness: 0.1,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = type === "plane" ? 0.01 : 0.75;
      mesh.position.x = (Math.random() - 0.5) * 3;
      mesh.position.z = (Math.random() - 0.5) * 3;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      if (type === "plane") {
        mesh.rotation.x = -Math.PI / 2;
      }

      sceneRef.current.add(mesh);

      const id = `${type}-${Date.now()}`;
      const newObj: SceneObject = {
        id,
        mesh,
        name: `${type.charAt(0).toUpperCase() + type.slice(1)} ${objects.length + 1}`,
        type,
      };

      setObjects((prev) => [...prev, newObj]);
      setSelectedId(id);
    },
    [materialColor, objects.length]
  );

  // {t.modelingUi.delete} selected
  const deleteSelected = useCallback(() => {
    if (!selectedId || !sceneRef.current) return;
    const obj = objects.find((o) => o.id === selectedId);
    if (!obj) return;

    sceneRef.current.remove(obj.mesh);
    obj.mesh.geometry.dispose();
    (obj.mesh.material as THREE.Material).dispose();

    setObjects((prev) => prev.filter((o) => o.id !== selectedId));
    setSelectedId(null);
  }, [selectedId, objects]);

  // {t.modelingUi.duplicate} selected
  const duplicateSelected = useCallback(() => {
    if (!selectedId || !sceneRef.current) return;
    const obj = objects.find((o) => o.id === selectedId);
    if (!obj) return;

    const newMesh = obj.mesh.clone();
    const mat = (obj.mesh.material as THREE.MeshStandardMaterial).clone();
    newMesh.material = mat;
    newMesh.position.x += 1.5;
    sceneRef.current.add(newMesh);

    const id = `${obj.type}-${Date.now()}`;
    const newObj: SceneObject = {
      id,
      mesh: newMesh,
      name: `${obj.name} Copy`,
      type: obj.type,
    };
    setObjects((prev) => [...prev, newObj]);
    setSelectedId(id);
  }, [selectedId, objects]);

  // {t.modelingUi.transform} selected
  const transformSelected = useCallback(
    (axis: "x" | "y" | "z", delta: number) => {
      if (!selectedId) return;
      const obj = objects.find((o) => o.id === selectedId);
      if (!obj) return;

      switch (transformMode) {
        case "translate":
          obj.mesh.position[axis] += delta;
          break;
        case "rotate":
          obj.mesh.rotation[axis] += delta * 0.5;
          break;
        case "scale":
          obj.mesh.scale[axis] += delta * 0.3;
          obj.mesh.scale[axis] = Math.max(0.1, obj.mesh.scale[axis]);
          break;
      }
      // Force re-render of outline
      setObjects((prev) => [...prev]);
    },
    [selectedId, objects, transformMode]
  );

  // Apply color to selected
  const applyColor = useCallback(
    (color: string) => {
      setMaterialColor(color);
      if (!selectedId) return;
      const obj = objects.find((o) => o.id === selectedId);
      if (!obj) return;
      (obj.mesh.material as THREE.MeshStandardMaterial).color.set(color);
    },
    [selectedId, objects]
  );

  // {t.modelingUi.export} as OBJ
  const exportOBJ = useCallback(async () => {
    const { OBJ{t.modelingUi.export}er } = await import("three/examples/jsm/exporters/OBJ{t.modelingUi.export}er.js");
    const exporter = new OBJ{t.modelingUi.export}er();
    const exportScene = new THREE.Scene();
    objects.forEach((o) => exportScene.add(o.mesh.clone()));
    const result = exporter.parse(exportScene);
    const blob = new Blob([result], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sadir-model.obj";
    a.click();
    URL.revokeObjectURL(url);
  }, [objects]);

  // {t.modelingUi.export} as GLTF
  const exportGLTF = useCallback(async () => {
    const { GLTF{t.modelingUi.export}er } = await import("three/examples/jsm/exporters/GLTF{t.modelingUi.export}er.js");
    const exporter = new GLTF{t.modelingUi.export}er();
    const exportScene = new THREE.Scene();
    objects.forEach((o) => {
      const clone = o.mesh.clone();
      clone.material = (o.mesh.material as THREE.Material).clone();
      exportScene.add(clone);
    });
    exporter.parse(
      exportScene,
      (result) => {
        const output = JSON.stringify(result, null, 2);
        const blob = new Blob([output], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "sadir-model.gltf";
        a.click();
        URL.revokeObjectURL(url);
      },
      (error) => console.error("GLTF export error:", error),
      {}
    );
  }, [objects]);

  const selectedObj = objects.find((o) => o.id === selectedId);

  const colorPresets = [
    "#c8956c", "#a67c52", "#8b6914", "#d4a574",
    "#e8d5c0", "#ffffff", "#888888", "#333333",
    "#c0392b", "#2980b9", "#27ae60", "#f39c12",
  ];

  const shapeTools = [
    { type: "cube", label: t.modelingUi.shapes.cube, icon: "▣" },
    { type: "cylinder", label: t.modelingUi.shapes.cylinder, icon: "⬡" },
    { type: "sphere", label: t.modelingUi.shapes.sphere, icon: "◉" },
    { type: "plane", label: t.modelingUi.shapes.plane, icon: "▬" },
    { type: "cone", label: t.modelingUi.shapes.cone, icon: "△" },
    { type: "torus", label: t.modelingUi.shapes.torus, icon: "◎" },
  ];

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col lg:flex-row">
      {/* Left Toolbar */}
      <div className="flex w-full flex-shrink-0 flex-col gap-4 overflow-y-auto border-b border-border bg-card p-4 lg:w-64 lg:border-b-0 lg:border-r">
        {/* Shape creation */}
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.modelingUi.createObject}</h3>
          <div className="grid grid-cols-3 gap-1.5">
            {shapeTools.map((s) => (
              <button
                key={s.type}
                onClick={() => addObject(s.type)}
                className="flex flex-col items-center gap-1 rounded-lg border border-border bg-background p-2 text-xs font-medium text-foreground transition-colors hover:bg-accent"
              >
                <span className="text-lg">{s.icon}</span>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* {t.modelingUi.transform} mode */}
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.modelingUi.transform}</h3>
          <div className="flex gap-1">
            {(["translate", "rotate", "scale"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => set{t.modelingUi.transform}Mode(mode)}
                className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold capitalize transition-colors ${
                  transformMode === mode
                    ? "bg-primary text-primary-foreground"
                    : "bg-background border border-border text-foreground hover:bg-accent"
                }`}
              >
                {mode === "translate" ? t.modelingUi.move : mode === "rotate" ? t.modelingUi.rotate : t.modelingUi.scale}
              </button>
            ))}
          </div>

          {selectedObj && (
            <div className="mt-3 space-y-1.5">
              {(["x", "y", "z"] as const).map((axis) => (
                <div key={axis} className="flex items-center gap-1">
                  <span className={`w-5 text-center text-xs font-bold ${
                    axis === "x" ? "text-red-500" : axis === "y" ? "text-green-500" : "text-blue-500"
                  }`}>
                    {axis.toUpperCase()}
                  </span>
                  <button
                    onClick={() => transformSelected(axis, -0.3)}
                    className="rounded bg-background border border-border px-2 py-1 text-xs hover:bg-accent"
                  >
                    −
                  </button>
                  <span className="flex-1 text-center text-[11px] text-muted-foreground font-mono">
                    {transformMode === "translate"
                      ? selectedObj.mesh.position[axis].toFixed(2)
                      : transformMode === "rotate"
                      ? ((selectedObj.mesh.rotation[axis] * 180) / Math.PI).toFixed(1) + "°"
                      : selectedObj.mesh.scale[axis].toFixed(2)}
                  </span>
                  <button
                    onClick={() => transformSelected(axis, 0.3)}
                    className="rounded bg-background border border-border px-2 py-1 text-xs hover:bg-accent"
                  >
                    +
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Material color */}
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.modelingUi.materialColor}</h3>
          <div className="grid grid-cols-6 gap-1.5">
            {colorPresets.map((c) => (
              <button
                key={c}
                onClick={() => applyColor(c)}
                className={`h-7 w-full rounded-md border-2 transition-transform hover:scale-110 ${
                  materialColor === c ? "border-primary" : "border-transparent"
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input
              type="color"
              value={materialColor}
              onChange={(e) => applyColor(e.target.value)}
              className="h-8 w-8 cursor-pointer rounded border-0"
            />
            <span className="text-xs text-muted-foreground font-mono">{materialColor}</span>
          </div>
        </div>

        {/* {t.modelingUi.actions} */}
        {selectedObj && (
          <div>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.modelingUi.actions}</h3>
            <div className="flex gap-1.5">
              <button
                onClick={duplicateSelected}
                className="flex-1 rounded-lg border border-border bg-background px-2 py-2 text-xs font-medium text-foreground hover:bg-accent"
              >
                {t.modelingUi.duplicate}
              </button>
              <button
                onClick={deleteSelected}
                className="flex-1 rounded-lg bg-red-500/10 px-2 py-2 text-xs font-medium text-red-600 hover:bg-red-500/20"
              >
                {t.modelingUi.delete}
              </button>
            </div>
          </div>
        )}

        {/* Scene objects */}
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            {t.modelingUi.scene} ({objects.length})
          </h3>
          <div className="max-h-40 space-y-1 overflow-y-auto">
            {objects.map((obj) => (
              <button
                key={obj.id}
                onClick={() => setSelectedId(obj.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                  selectedId === obj.id
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-accent"
                }`}
              >
                {obj.name}
              </button>
            ))}
            {objects.length === 0 && (
              <p className="text-xs text-muted-foreground italic">{t.modelingUi.noObjectsYet}</p>
            )}
          </div>
        </div>

        {/* {t.modelingUi.view} options */}
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.modelingUi.view}</h3>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-foreground">
            <input
              type="checkbox"
              checked={gridVisible}
              onChange={(e) => setGridVisible(e.target.checked)}
              className="accent-primary"
            />
            {t.modelingUi.showGrid}
          </label>
        </div>

        {/* {t.modelingUi.export} */}
        <div className="mt-auto">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.modelingUi.export}</h3>
          <div className="flex gap-1.5">
            <button
              onClick={exportOBJ}
              disabled={objects.length === 0}
              className="flex-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-md disabled:opacity-40"
            >
              OBJ
            </button>
            <button
              onClick={exportGLTF}
              disabled={objects.length === 0}
              className="flex-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-md disabled:opacity-40"
            >
              GLTF
            </button>
          </div>
        </div>
      </div>

      {/* 3D {t.modelingUi.view}port */}
      <div className="relative flex-1">
        <div
          ref={canvasRef}
          className="h-full w-full cursor-crosshair"
          onClick={handleCanvasClick}
        />

        {/* {t.modelingUi.view}port info overlay */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full bg-card/80 px-3 py-1 text-[10px] font-medium text-muted-foreground backdrop-blur-sm">
            {t.modelingUi.orbitHint}
          </span>
          {selectedObj && (
            <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-semibold text-primary">
              {t.modelingUi.selected}: {selectedObj.name}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
