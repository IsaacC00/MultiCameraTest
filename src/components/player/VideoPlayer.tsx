"use client";

import { useEffect, useRef, useState } from "react";

type CameraType = "general" | "left" | "right";

const videos = {
    general: "/media/lesson-1/general.mp4",
    left: "/media/lesson-1/left.mp4",
    right: "/media/lesson-1/right.mp4",
};

export default function VideoPlayer() {
    const videoRef = useRef<HTMLVideoElement>(null);

    // Videos ocultos para precarga
    const preloadGeneralRef = useRef<HTMLVideoElement>(null);
    const preloadLeftRef = useRef<HTMLVideoElement>(null);
    const preloadRightRef = useRef<HTMLVideoElement>(null);

    const pendingTimeRef = useRef<number | null>(null);
    const pendingPlayRef = useRef(false);

    const [camera, setCamera] = useState<CameraType>("general");
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        const video = videoRef.current;

        if (!video) return;

        const updateTime = () => {
            setCurrentTime(video.currentTime);
        };

        const updateDuration = () => {
            setDuration(video.duration || 0);
        };

        video.addEventListener("timeupdate", updateTime);
        video.addEventListener("loadedmetadata", updateDuration);

        return () => {
            video.removeEventListener("timeupdate", updateTime);
            video.removeEventListener("loadedmetadata", updateDuration);
        };
    }, []);

    const switchCamera = (newCamera: CameraType) => {
        const video = videoRef.current;

        if (!video) return;

        if (newCamera === camera) return;

        const savedTime = video.currentTime;
        const wasPlaying = !video.paused;

        console.log("=================================");
        console.log("Cambiando a:", newCamera);
        console.log("Tiempo guardado:", savedTime);

        pendingTimeRef.current = savedTime;
        pendingPlayRef.current = wasPlaying;

        setCamera(newCamera);
    };

    const handleLoadedMetadata = () => {
        const video = videoRef.current;

        if (!video) return;

        console.log("Metadata cargada:", camera);

        if (pendingTimeRef.current !== null) {
            console.log("Restaurando tiempo:", pendingTimeRef.current);

            video.currentTime = pendingTimeRef.current;

            pendingTimeRef.current = null;
        }

        if (pendingPlayRef.current) {
            console.log("Reanudando reproducción");

            video.play();

            pendingPlayRef.current = false;
        }

        setDuration(video.duration || 0);
    };

    const formatTime = (seconds: number) => {
        if (!Number.isFinite(seconds)) return "00:00";

        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);

        return `${String(mins).padStart(2, "0")}:${String(
            secs
        ).padStart(2, "0")}`;
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">

            {/* VIDEO PRINCIPAL */}
            <video
                ref={videoRef}
                src={videos[camera]}
                controls
                preload="auto"
                onLoadedMetadata={handleLoadedMetadata}
                className="w-full rounded-xl border"
            />

            {/* VIDEOS OCULTOS PARA PRECARGA */}
            <video
                ref={preloadGeneralRef}
                src={videos.general}
                preload="auto"
                muted
                style={{ display: "none" }}
            />

            <video
                ref={preloadLeftRef}
                src={videos.left}
                preload="auto"
                muted
                style={{ display: "none" }}
            />

            <video
                ref={preloadRightRef}
                src={videos.right}
                preload="auto"
                muted
                style={{ display: "none" }}
            />

            <div className="flex flex-col md:flex-row gap-4">
                <button
                    onClick={() => switchCamera("general")}
                    className={`px-4 py-2 rounded-lg text-white ${camera === "general"
                        ? "bg-blue-700"
                        : "bg-blue-500"
                        }`}
                >
                    Vista General
                </button>

                <button
                    onClick={() => switchCamera("left")}
                    className={`px-4 py-2 rounded-lg text-white ${camera === "left"
                        ? "bg-blue-700"
                        : "bg-blue-500"
                        }`}
                >
                    Mano Izquierda
                </button>

                <button
                    onClick={() => switchCamera("right")}
                    className={`px-4 py-2 rounded-lg text-white ${camera === "right"
                        ? "bg-blue-700"
                        : "bg-blue-500"
                        }`}
                >
                    Mano Derecha
                </button>
            </div>

            <div className="border rounded-xl p-4 space-y-2">
                <h2 className="font-bold text-lg">
                    Información del sistema
                </h2>

                <p>
                    <strong>Cámara actual:</strong> {camera}
                </p>

                <p>
                    <strong>Tiempo actual:</strong>{" "}
                    {formatTime(currentTime)}
                </p>

                <p>
                    <strong>Duración:</strong>{" "}
                    {formatTime(duration)}
                </p>

                <p>
                    <strong>Video cargado:</strong>{" "}
                    {videos[camera]}
                </p>

                <p>
                    <strong>Precarga activa:</strong> Sí
                </p>
            </div>
        </div>
    );
}