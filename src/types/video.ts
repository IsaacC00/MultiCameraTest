export type CameraType =
    | "general"
    | "left"
    | "right";

export interface LessonVideo {
    id: string;
    title: string;

    duration: number;

    storageSizeGB: number;

    cameras: {
        general: string;
        left: string;
        right: string;
    };
}