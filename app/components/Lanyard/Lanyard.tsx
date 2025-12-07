/* eslint-disable react/no-unknown-property */
"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, extend, useFrame, type RootState } from "@react-three/fiber";
import {
  useTexture,
  useGLTF,
  Environment,
  Lightformer,
} from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RigidBodyProps,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import * as THREE from "three";

// NOTE: assets harus di folder public, akses pakai path mulai dari '/'.
// const cardGLB = "/assets/lanyard/card.glb"; // GLB file seems corrupted
// const lanyard = "/assets/lanyard/lanyard.png";

extend({ MeshLineGeometry, MeshLineMaterial });

interface LanyardProps {
  position?: [number, number, number];
  gravity?: [number, number, number];
  fov?: number;
  transparent?: boolean;
}

export default function Lanyard({
  position = [0, 0, 30],
  gravity = [0, -40, 0],
  fov = 20,
  transparent = true,
}: LanyardProps) {
  return (
    <div className="relative z-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 15 }}
        gl={{ alpha: true }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color(0x000000), 0);
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={Math.PI} />
        
        {/* Debug Sphere REMOVED */}

        <Physics
          interpolate
          gravity={[gravity[0], gravity[1], gravity[2]]}
          timeStep={1 / 60}
        >
          <Band />
        </Physics>
        <Environment background={false} blur={0.75}>
          <Lightformer
            intensity={2}
            color="white"
            position={[0, -1, 5]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[-1, -1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[1, 1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={10}
            color="white"
            position={[-10, 0, 14]}
            rotation={[0, Math.PI / 2, Math.PI / 3]}
            scale={[100, 10, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}

/* ---------------- Band component ---------------- */
interface BandProps {
  maxSpeed?: number;
  minSpeed?: number;
}

function Band({ maxSpeed = 50, minSpeed = 10 }: BandProps) {
  const band = useRef<any>(null);
  const fixed = useRef<any>(null);
  const j1 = useRef<any>(null);
  const j2 = useRef<any>(null);
  const j3 = useRef<any>(null);
  const card = useRef<any>(null);

  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();

  const segmentProps: any = {
    type: "dynamic" as RigidBodyProps["type"],
    canSleep: true,
    colliders: false,
    angularDamping: 10,
    linearDamping: 10,
  };

  // useGLTF dan useTexture
  // const { nodes, materials } = useGLTF("/assets/lanyard/card.glb") as any;
  // const texture = useTexture("/assets/lanyard/lanyard.png");

  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ])
  );
  const [dragged, drag] = useState<false | THREE.Vector3>(false);
  const [hovered, hover] = useState(false);

  const [isSmall, setIsSmall] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const handleResize = (): void => {
      setIsSmall(window.innerWidth < 1024);
    };
    window.addEventListener("resize", handleResize);
    return (): void => window.removeEventListener("resize", handleResize);
  }, []);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.5]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.5]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.5]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.25, 0], // Anchor at top of the card (half-height of 2.25)
  ]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => {
        document.body.style.cursor = "auto";
      };
    }
  }, [hovered, dragged]);

  /*
  useEffect(() => {
    if (texture) {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(-1, 1);
      texture.flipY = false;
    }
  }, [texture]);
  */

  useFrame((state: RootState, delta: number) => {
    if (dragged && typeof dragged !== "boolean") {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp?.());
      if (card.current?.setNextKinematicTranslation) {
        card.current.setNextKinematicTranslation({
          x: vec.x - dragged.x,
          y: vec.y - dragged.y,
          z: vec.z - dragged.z,
        });
      }
    }
    if (fixed.current) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped) {
          const t = ref.current.translation?.();
          ref.current.lerped = new THREE.Vector3().copy(
            t || new THREE.Vector3()
          );
        }
        const curTrans = ref.current.translation?.();
        if (!curTrans) return;
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, ref.current.lerped.distanceTo(curTrans))
        );
        ref.current.lerped.lerp(
          curTrans,
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });

      if (
        j3.current?.translation &&
        j2.current?.lerped &&
        j1.current?.lerped &&
        fixed.current?.translation
      ) {
        curve.points[0].copy(j3.current.translation());
        curve.points[1].copy(j2.current.lerped);
        curve.points[2].copy(j1.current.lerped);
        curve.points[3].copy(fixed.current.translation());
        if (band.current?.geometry?.setPoints) {
          band.current.geometry.setPoints(curve.getPoints(32));
        }
      }
    }
  });

  curve.curveType = "chordal";
  
  /*
  if (texture) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(-1, 1);
    texture.flipY = false;
    }
  */

  return (
    <>
      <group position={[0, 3, 0]}>
        <RigidBody
          ref={fixed}
          {...segmentProps}
          type={"fixed" as RigidBodyProps["type"]}
        />
        <RigidBody
          position={[0, -0.5, 0]}
          ref={j1}
          {...segmentProps}
          type={"dynamic" as RigidBodyProps["type"]}
        >
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[0, -1.0, 0]}
          ref={j2}
          {...segmentProps}
          type={"dynamic" as RigidBodyProps["type"]}
        >
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[0, -1.5, 0]}
          ref={j3}
          {...segmentProps}
          type={"dynamic" as RigidBodyProps["type"]}
        >
          <BallCollider args={[0.1]} />
        </RigidBody>

        <RigidBody
          position={[0, -2.75, 0]}
          ref={card}
          {...segmentProps}
          type={
            dragged
              ? ("kinematicPosition" as RigidBodyProps["type"])
              : ("dynamic" as RigidBodyProps["type"])
          }
          enabledRotations={[true, false, true]}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, 0, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e: any) => {
              e.target.releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e: any) => {
              e.target.setPointerCapture(e.pointerId);
              const cardPos = card.current?.translation
                ? card.current.translation()
                : new THREE.Vector3();
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(cardPos)));
            }}
          >
            {/* Sleek Dark ID Card */}
            <mesh>
              <boxGeometry args={[0.7, 1, 0.05]} />
              <meshPhysicalMaterial
                color="#1a1a1a"
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.3}
                metalness={0.8}
              />
            </mesh>
            {/* White Header Strip */}
            <mesh position={[0, 0.4, 0.03]}>
              <boxGeometry args={[0.6, 0.1, 0.01]} />
              <meshBasicMaterial color="white" />
            </mesh>
            {/* Photo Placeholder */}
            <mesh position={[0, 0.1, 0.03]}>
              <planeGeometry args={[0.3, 0.3]} />
              <meshBasicMaterial color="#333" />
            </mesh>
            {/* Name Lines */}
            <mesh position={[0, -0.2, 0.03]}>
              <planeGeometry args={[0.5, 0.05]} />
              <meshBasicMaterial color="#666" />
            </mesh>
             <mesh position={[0, -0.3, 0.03]}>
              <planeGeometry args={[0.3, 0.05]} />
              <meshBasicMaterial color="#666" />
            </mesh>
            {/* Clip part */}
            <mesh position={[0, 0.55, 0]}>
              <boxGeometry args={[0.2, 0.1, 0.06]} />
              <meshStandardMaterial color="#666" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        </RigidBody>
      </group>

      <mesh ref={band}>
        <meshLineGeometry attach="geometry" />
        <meshLineMaterial
          attach="material"
          color="white"
          depthTest={false}
          resolution={isSmall ? [1000, 2000] : [1000, 1000]}
          // useMap={true}
          // map={texture}
          lineWidth={1}
        />
      </mesh>
    </>
  );
}
