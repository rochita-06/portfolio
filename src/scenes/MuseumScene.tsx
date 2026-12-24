import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const ROOMS = ['Entrance','Projects','Skills','Achievements','Contact'];
const D = 20; // room depth; room i is centred at z = -i * D

function Box({ p, s, c = '#F7F6F2', r = 0.85, m = 0 }: { p: [number,number,number]; s: [number,number,number]; c?: string; r?: number; m?: number }) {
  return <mesh position={p} castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={c} roughness={r} metalness={m} /></mesh>;
}
function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const g = new THREE.PMREMGenerator(gl), room = new RoomEnvironment(), t = g.fromScene(room, 0.04);
    scene.environment = t.texture; scene.environmentIntensity = 0.5;
    return () => { scene.environment = null; t.dispose(); g.dispose(); };
  }, [gl, scene]);
  return null;
}
function Sculpture() {
  const ref = useRef<THREE.Group>(null);
  const still = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  useFrame((_, dt) => { if (!still && ref.current) ref.current.rotation.y += dt * 0.08; });
  return <group ref={ref} position={[0, 3.2, -2]}>
    {[[0,0,0],[Math.PI/2,0.5,0],[0.5,Math.PI/2,0]].map((r, i) =>
      <mesh key={i} rotation={r as [number,number,number]} castShadow><torusGeometry args={[1.7, 0.13, 24, 128]} />
        <meshStandardMaterial color="#B9C1C6" metalness={1} roughness={0.28} /></mesh>)}
  </group>;
}
function NameWall() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
    const x = c.getContext('2d')!; x.fillStyle = '#242A30'; x.textAlign = 'center';
    x.font = '700 96px Manrope, sans-serif'; x.fillText('ROCHITA', 512, 150); x.fillText('GUDE', 512, 260);
    x.font = '400 40px Inter, sans-serif'; x.fillText('Computer Science & Data Science', 512, 360);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  return <mesh position={[-5.2, 3.2, -9.7]}><planeGeometry args={[5, 2.5]} /><meshBasicMaterial map={tex} transparent /></mesh>;
}
function Architecture() {
  return <>{ROOMS.map((_, i) => <group key={i} position={[0, 0, -i * D]}>
    <Box p={[0,-0.1,0]} s={[16,0.2,D]} c="#F1F0EC" r={0.25} />
    {[-8, 8].map(x => <Box key={x} p={[x,4,0]} s={[0.3,8,D]} />)}
    {[-5, 5].map(x => <Box key={x} p={[x,8,0]} s={[6,0.3,D]} />)}
    {[-5.25, 5.25].map(x => <Box key={x} p={[x,4,-D/2]} s={[5.5,8,0.4]} />)}
    <Box p={[0,7,-D/2]} s={[5,2,0.4]} />
    {i === 1 && [-4, 0, 4].map((x, k) => <Box key={x} p={[x, 0.55, k === 1 ? -5 : -1]} s={[1.6,1.1,1.6]} c="#DCE9EE" />)}
  </group>)}
    <Box p={[0,4,-4.5*D]} s={[16,8,0.2]} c="#DCE9EE" r={0.1} />
  </>;
}
function Rig({ room }: { room: number }) {
  useFrame(({ camera }, dt) => {
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 8.5 - room * D, 2.5, dt);
    camera.position.x = 4 * Math.exp(-(((camera.position.z + 2) / 4) ** 2)); // step around the sculpture
  });
  return null;
}
export default function MuseumScene({ room }: { room: number }) {
  return <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 2.4, 8.5], fov: 60 }}>
    <color attach="background" args={['#DCE9EE']} />
    <Environment />
    <hemisphereLight args={['#ffffff', '#B9C1C6', 0.7]} />
    {/* one daylight source; the shadow frustum covers all five rooms */}
    <directionalLight position={[4, 30, -36]} onUpdate={l => { l.target.position.set(0, 0, -40); l.target.updateMatrixWorld(); }} intensity={1.4} castShadow
      shadow-mapSize={[2048, 2048]} shadow-camera-left={-55} shadow-camera-right={55} shadow-camera-top={55} shadow-camera-bottom={-55} />
    <Architecture /><Box p={[0, 0.6, -2]} s={[1.4, 1.2, 1.4]} /><Sculpture /><NameWall /><Rig room={room} />
  </Canvas>;
}
