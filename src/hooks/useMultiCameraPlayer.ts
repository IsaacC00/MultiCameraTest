import { CameraType } from "@/types/video";
import { useState } from "react";

const [camera, setCamera] =
    useState<CameraType>("general");

const [currentTime, setCurrentTime] =
    useState(0);

const [duration, setDuration] =
    useState(0);

const [isPlaying, setIsPlaying] =
    useState(false);

