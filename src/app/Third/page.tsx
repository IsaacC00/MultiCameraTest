"use client";

import { CameraType } from "@/data/lessons";
import { useRef, useState } from "react";

const lesson = {
    title: "Smoke on the Water",

    cameras: {
        general: "/media/lesson-1/general.mp4",
        left: "/media/lesson-1/left.mp4",
        right: "/media/lesson-1/right.mp4",
    },
};

export default function MultiViewPlayer() {


    const generalRef = useRef<HTMLVideoElement>(null);
    const leftRef = useRef<HTMLVideoElement>(null);
    const rightRef = useRef<HTMLVideoElement>(null);

    const [activeCamera, setActiveCamera] = useState<CameraType | null>(null);
    const handlePlay = (camera: CameraType) => {

        setActiveCamera(camera);

        if (camera !== "general") {
            generalRef.current?.pause();
        }

        if (camera !== "left") {
            leftRef.current?.pause();
        }

        if (camera !== "right") {
            rightRef.current?.pause();
        }

    };
    return (
        <div className="max-w-7xl mx-auto p-8 space-y-8">

            {/* Encabezado */}

            <div className="space-y-2">
                <h1 className="text-3xl font-bold">
                    Vista Multicámara
                </h1>

            </div>

            {/* Vista principal */}

            <section className="space-y-3">

                <h2 className="text-xl font-semibold flex items-center gap-2">
                    🎥 Vista General
                </h2>

                <video
                    ref={generalRef}
                    controls
                    preload="auto"
                    src={lesson.cameras.general}
                    className="w-full rounded-2xl bg-black shadow-xl border"
                    onPlay={() => handlePlay("general")}
                />

            </section>

            {/* Cámaras secundarias */}

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <div className="rounded-2xl border bg-neutral-900 p-4">

                    <h3 className="mb-3 text-lg font-semibold text-white">
                        👈 Mano Izquierda
                    </h3>

                    <video
                        ref={leftRef}
                        controls
                        preload="auto"
                        src={lesson.cameras.left}
                        className="w-full rounded-xl bg-black"
                        onPlay={() => handlePlay("left")}
                    />

                </div>

                <div className="rounded-2xl border bg-neutral-900 p-4">

                    <h3 className="mb-3 text-lg font-semibold text-white">
                        👉 Mano Derecha
                    </h3>

                    <video
                        ref={rightRef}
                        controls
                        preload="auto"
                        src={lesson.cameras.right}
                        className="w-full rounded-xl bg-black"
                        onPlay={() => handlePlay("right")}
                    />

                </div>

            </section>

            {/* Información */}

            <section className="rounded-2xl border bg-neutral-900 p-6">

                <h3 className="font-semibold text-lg text-white mb-4">
                    Información
                </h3>

                <div className="grid md:grid-cols-2 gap-4 text-neutral-300">

                    <div>
                        <strong>Modo:</strong> Multicámara simultánea
                    </div>

                    <div>
                        <strong>Cámaras:</strong> 3
                    </div>

                    <div>
                        <strong>Ventaja:</strong> El alumno puede observar todas las perspectivas.
                    </div>

                    <div>
                        <strong>Consideración:</strong> Menor consumo de recursos del navegador y vps.
                        aprobado para videos de larga duracion
                    </div>

                </div>

            </section>

        </div>
    );
}