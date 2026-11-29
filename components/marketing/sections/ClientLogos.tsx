import Image from "next/image";
import { Container } from "@/components/marketing/Container";
import { Marquee } from "@/components/ui/marquee";
import hallensteins from "@/public/clients/hallensteins.png";
import hatch from "@/public/clients/hatch.svg";
import ziwi from "@/public/clients/ziwi.svg";
import ajhackett from "@/public/clients/ajhackett.svg";
import daylyte from "@/public/clients/daylyte.png";
import motorhub from "@/public/clients/motorhub.png";
import d3 from "@/public/clients/d3.png";
import lifestream from "@/public/clients/lifestream.png";
import wingermotors from "@/public/clients/wingermotors.png";
import kernel from "@/public/clients/kernel.png";
import upEducation from "@/public/clients/up-education.png";
import shotoverJet from "@/public/clients/shotover-jet.svg";
import roofingOutlet from "@/public/clients/roofing-outlet.png";

/* Client wordmarks, rendered as ink silhouettes (brightness-0 + opacity)
   so mixed source files sit quietly in the blueprint palette. Heights are
   tuned per mark so wordmarks and emblems carry even visual weight -
   don't normalize them to one value. To add a client: drop the file in
   public/clients/ and add a row. */
const CLIENTS: { name: string; src: typeof hallensteins; height: number }[] = [
  { name: "Daylyte", src: daylyte, height: 30 },
  { name: "Hatch", src: hatch, height: 33 },
  { name: "Shotover Jet", src: shotoverJet, height: 45 },
  { name: "Ziwi", src: ziwi, height: 45 },
  { name: "Kernel", src: kernel, height: 30 },
  { name: "AJ Hackett Bungy", src: ajhackett, height: 63 },
  { name: "Hallensteins", src: hallensteins, height: 27 },
  { name: "UP Education", src: upEducation, height: 50 },
  { name: "Motorhub", src: motorhub, height: 30 },
  { name: "Winger Motors", src: wingermotors, height: 29 },
  { name: "Roofing Outlet", src: roofingOutlet, height: 42 },
  { name: "Lifestream", src: lifestream, height: 30 },
  { name: "d3", src: d3, height: 50 },
];

/** A quiet "Trusted by" strip on white: mono label, ink-silhouette client
    logos drifting past in a slow marquee (paused on hover, and by the
    prefers-reduced-motion rule in globals.css). */
export function ClientLogos() {
  return (
    <section className="surface-card border-y border-border py-10 md:py-12 2xl:py-16">
      <Container>
        <p className="label-mono text-center text-[0.65rem] text-muted-foreground">
          Trusted by
        </p>
        {/* Held inside the container so marks fade in and out exactly on the
            content margin line, not at the viewport edge. */}
        <Marquee
          pauseOnHover
          className="mt-8 px-0 py-0 [--duration:60s] [--gap:4rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [&>div]:items-center md:[--gap:6rem]"
        >
          {CLIENTS.map((client) => (
            <Image
              key={client.name}
              src={client.src}
              alt={client.name}
              unoptimized
              className="w-auto max-w-none shrink-0 brightness-0 opacity-45"
              style={{ height: client.height }}
            />
          ))}
        </Marquee>
      </Container>
    </section>
  );
}
