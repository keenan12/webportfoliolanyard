// global.d.ts
import * as THREE from "three";
import { Object3DNode } from "@react-three/fiber";

declare module "*.glb";
declare module "*.png";

// Deklarasi untuk module 'three.meshline'

declare module "meshline" {
  export class MeshLine extends THREE.BufferGeometry {
    setPoints(points: THREE.Vector3[] | Float32Array): void;
  }

  export class MeshLineGeometry extends THREE.BufferGeometry {}

  export class MeshLineMaterial extends THREE.Material {
    constructor(parameters?: any);
    color: THREE.Color | string;
    map: THREE.Texture;
    lineWidth: number;
    depthTest: boolean;
    resolution: [number, number];
    useMap: boolean;
    sizeAttenuation: boolean;
  }
}

//KOREKSI TIPE: Extend elemen intrinsik R3F
declare module "@react-three/fiber" {
  interface ThreeElements {
    // Definisi untuk <meshLineGeometry>
    meshLineGeometry: Object3DNode<
      MeshLineGeometry,
      typeof MeshLineGeometry
    > & {
      setPoints?: (points: THREE.Vector3[]) => void;
    };

    // Definisi untuk <meshLineMaterial>
    meshLineMaterial: Object3DNode<
      MeshLineMaterial,
      typeof MeshLineMaterial
    > & {
      // Properti kustom yang Anda gunakan di Lanyard.tsx
      color?: THREE.Color | string;
      depthTest?: boolean;
      resolution?: [number, number];
      useMap?: boolean;
      map?: THREE.Texture;
      lineWidth?: number;
      sizeAttenuation?: boolean;
    };
  }
}
