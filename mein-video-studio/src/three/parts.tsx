import {useMemo} from "react";
import * as THREE from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type Vec3 = [number, number, number];

/** Zeichnet eine Textur einmalig auf eine Leinwand. */
export const useCanvasTexture = (
  size: [number, number],
  draw: (ctx: CanvasRenderingContext2D) => void,
  repeat: [number, number] = [1, 1],
) =>
  useMemo(() => {
    const canvas = document.createElement("canvas");
    [canvas.width, canvas.height] = size;
    draw(canvas.getContext("2d")!);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(...repeat);
    texture.anisotropy = 8;
    return texture;
    // Die Zeichnung ist fest, deshalb genügt einmaliges Erzeugen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

export const Box = ({
  size,
  position,
  rotation,
  color,
  radius = 0.03,
  map,
}: {
  size: Vec3;
  position?: Vec3;
  rotation?: Vec3;
  color?: string;
  radius?: number;
  map?: THREE.Texture;
}) => {
  const [x, y, z] = size;
  const geometry = useMemo(
    () => new RoundedBoxGeometry(x, y, z, 4, Math.min(radius, x / 2, y / 2, z / 2)),
    [x, y, z, radius],
  );
  return (
    <mesh geometry={geometry} position={position} rotation={rotation} castShadow receiveShadow>
      <meshStandardMaterial color={color ?? "#ffffff"} map={map} roughness={0.75} />
    </mesh>
  );
};

export const Ball = ({
  position,
  radius,
  scale = [1, 1, 1],
  rotation,
  color,
  roughness = 0.6,
}: {
  position: Vec3;
  radius: number;
  scale?: Vec3;
  rotation?: Vec3;
  color: string;
  roughness?: number;
}) => (
  <mesh position={position} scale={scale} rotation={rotation} castShadow receiveShadow>
    <sphereGeometry args={[radius, 32, 24]} />
    <meshStandardMaterial color={color} roughness={roughness} />
  </mesh>
);

/** Runde Verbindung zwischen zwei Punkten, zum Beispiel ein Unterarm. */
export const Limb = ({
  from,
  to,
  radius,
  color,
}: {
  from: Vec3;
  to: Vec3;
  radius: number;
  color: string;
}) => {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const direction = b.clone().sub(a);
  const length = direction.length();
  const quaternion = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.normalize(),
  );
  return (
    <mesh position={a.add(b).multiplyScalar(0.5)} quaternion={quaternion} castShadow receiveShadow>
      <capsuleGeometry args={[radius, length, 8, 20]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
};
