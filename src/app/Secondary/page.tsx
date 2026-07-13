import VideoPlayer from "@/components/VideoPlayer/VideoPlayer";
import Image from "next/image";

export default function Home() {
    return (
        <main className="md:my-10 my-40">
            <h1 className="text-4xl font-bold mb-8 text-center">
                Lesson 2 Unit 4
            </h1>
            <h1 className="text-2xl font-bold mb-8 text-center">
                Smoke on the water
            </h1>
            <div >
                <div className="relative">
                    <VideoPlayer />
                </div>
            </div>
            <section className="my-20 p-10">

                <div className="rounded-2xl border bg-neutral-900 p-6">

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
                            <strong>Ventaja:</strong> Inmersion e interactividad con la paltaforma web.
                        </div>

                        <div>
                            <strong>Consideración:</strong> Mayor consumo de recursos del vps. No compatible con todos los navegadores.
                            aprobado para videos cortos (no exceder 5 min)
                        </div>

                    </div>

                </div>
            </section>
        </main>
    );
}
