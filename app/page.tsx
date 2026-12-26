import fs from "node:fs";
import path from "node:path";
import BuildSequence from "@/components/BuildSequence";
import ProjectCTA from "@/components/ProjectCTA";
import Stages from "@/components/Stages";
import Navbar from "@/components/Navbar";

// Reads public/frames at build time, so any file names work as long as they sort in order.
function getFrames(): string[] {
  return fs
    .readdirSync(path.join(process.cwd(), "public/frames"))
    .filter((f) => /\.(webp|jpe?g|png|avif|svg)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `/frames/${encodeURIComponent(f)}`);
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <BuildSequence frames={getFrames()} />
      <Stages />
      <ProjectCTA />
    </main>
  );
}
