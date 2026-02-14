'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Stage, PresentationControls, Float } from '@react-three/drei';
import { Suspense, useRef } from 'react';

function Model(props: any) {
    const { scene } = useGLTF('/coca_cola_low_poly.glb');
    const ref = useRef<any>(null);

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y += 0.005;
        }
    });

    return (
        // @ts-ignore
        <primitive
            ref={ref}
            object={scene}
            {...props}
            scale={2.5}
        />
    );
}

export function ColaModel() {
    return (
        <div className="w-full h-[600px] relative z-10">
            <Canvas dpr={[1, 2]} camera={{ fov: 45 }} shadows>
                <Suspense fallback={null}>
                    <PresentationControls
                        speed={1.5}
                        global
                        zoom={0.5}
                        polar={[-0.1, Math.PI / 4]}
                    >
                        <Stage environment="city" intensity={0.6} castShadow={false}>
                            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                                <Model />
                            </Float>
                        </Stage>
                    </PresentationControls>
                </Suspense>
            </Canvas>
        </div>
    );
}
