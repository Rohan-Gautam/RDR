"use client";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { useRef, Suspense } from "react";
import { Mesh, TextureLoader, SRGBColorSpace } from "three";
import { projects } from "@/content/projects";
function Pane({ index }: { index: number }) {
  const mesh = useRef<Mesh>(null);
  const map = useLoader(
    TextureLoader,
    "/work/" + projects[index].slug + "/cover.webp",
  );
  useFrame(({ pointer, gl }) => {
    const m = mesh.current;
    if (!m) return;
    const shift = index ? 1 : -1;
    gl.domElement.closest(".poster")?.classList.add("ready");
    m.position.x = shift * 0.32 + pointer.x * 0.19;
    m.position.y =
      -shift * (0.78 + Math.min(1, scrollY / 600) * 0.38) + pointer.y * 0.15;
    m.rotation.set(-0.11 + pointer.y * 0.08, -0.32 + pointer.x * 0.12, 0.14);
  });
  return (
    <mesh ref={mesh} position={[0, 0, index * 0.46]}>
      <planeGeometry args={[4.05, 2.53]} />
      <meshBasicMaterial map={map} map-colorSpace={SRGBColorSpace} />
    </mesh>
  );
}
export default function Scene({ fail }: { fail: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 49 }}
      fallback={null}
      onCreated={({ gl }) =>
        gl.domElement.addEventListener("webglcontextlost", fail, { once: true })
      }
    >
      <pointLight color="#ff5b1f" position={[1, 2, 3]} />
      <Suspense fallback={null}>
        <Pane index={0} />
        <Pane index={1} />
      </Suspense>
    </Canvas>
  );
}
