import { CameraType } from "@/data/lessons";
interface Props {
    camera: CameraType;
    onChange: (c: CameraType) => void;
}

export default function CameraControls({ camera, onChange }: Props) {
    return (
        <div className="absolute md:bottom-16 -bottom-20 inset-x-0 flex justify-center pointer-events-none">

            <button
                onClick={() => onChange("left")}
                className={`px-4 py-2 pointer-events-auto rounded-full text-white backdrop-blur-md transition ${camera === "left"
                    ? "bg-blue-600/50"
                    : "bg-black/40 hover:bg-black/60 cursor-pointer"
                    }`}
            >
                👈 Mano Izquierda
            </button>

            <button
                onClick={() => onChange("general")}
                className={`px-4 py-2 pointer-events-auto rounded-full text-white backdrop-blur-md transition ${camera === "general"
                    ? "bg-blue-600/50"
                    : "bg-black/40 hover:bg-black/60 cursor-pointer"
                    }`}
            >
                🎥 General
            </button>

            <button
                onClick={() => onChange("right")}
                className={`px-4 py-2 pointer-events-auto rounded-full text-white backdrop-blur-md transition ${camera === "right"
                    ? "bg-blue-600/50"
                    : "bg-black/40 hover:bg-black/60 cursor-pointer"
                    }`}
            >
                👉 Mano Derecha
            </button>

        </div>
    );
}