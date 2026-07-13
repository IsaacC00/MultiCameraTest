"use client";

import { useRef, useState } from "react";
import { lesson, CameraType } from "@/data/lessons";

import CameraControls from "../CameraControls/CameraControl";

export default function VideoPlayer() {
    const videoRef = useRef<HTMLVideoElement>(null);

    const [camera, setCamera] = useState<CameraType>("general");
    const [currentTime, setCurrentTime] = useState(0);

    const pendingTime = useRef<number | null>(null);
    const pendingPlay = useRef(false);

    const switchCamera = (newCamera: CameraType) => {
        const video = videoRef.current;
        if (!video) return;

        if (newCamera === camera) return;

        pendingTime.current = video.currentTime;
        pendingPlay.current = !video.paused;

        setCamera(newCamera);
    };

    const handleLoaded = () => {
        const video = videoRef.current;
        if (!video) return;

        if (pendingTime.current !== null) {
            video.currentTime = pendingTime.current;
            pendingTime.current = null;
        }

        if (pendingPlay.current) {
            video.play();
            pendingPlay.current = false;
        }
    };

    return (
        <div className="relative w-full max-w-5xl mx-auto">

            {/* VIDEO */}
            <video
                ref={videoRef}
                src={lesson.cameras[camera]}
                controls
                className="w-full rounded-xl bg-black"
                onLoadedMetadata={handleLoaded}
                onTimeUpdate={() => {
                    if (!videoRef.current) return;
                    setCurrentTime(videoRef.current.currentTime);
                }}
            />

            {/* OVERLAY UI */}
            <CameraControls
                camera={camera}
                onChange={switchCamera}
            />

        </div>
    );
}