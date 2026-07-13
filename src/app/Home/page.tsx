import VideoPlayer from "@/components/player/VideoPlayer";
import { Sidebar } from "@/components/ui/SideBar";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Lesson 1 Unit 7
      </h1>

      <VideoPlayer />
    </main>
  );
}
