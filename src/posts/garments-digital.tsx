import GreenLink from "@/components/GreenLink";
import type { Post } from ".";

export default {
  slug: "garments-digital",
  title: "Garments Digital",
  date: "2023-10-25",
  preview: "A browser-based tool for digital garment design",
  body: (
    <>
      <p>
        Felix Willen and I came up with <GreenLink href="https://garments.digital/">Garments.Digital</GreenLink> during a
        practice module in Code &amp; Context. Later Victor Jan Carlier joined.
      </p>
      <p>
        The project received the{" "}
        <GreenLink href="https://kisd.de/news/garments-digital-erhaelt-gruenderstipendium-nrw/">
          Gründerstipendium NRW
        </GreenLink>{" "}
        and{" "}
        <GreenLink href="https://www.th-koeln.de/hochschule/studierende-der-th-koeln-entwickeln-software-fuer-designerinnen_108858.php">
          TH Köln wrote about it
        </GreenLink>
        . The project has been stopped in 2024.
      </p>
      <img src="/posts/garments-digital/press-01.png" alt="Pink 3D T-shirt mockup with a Garments Digital print" />
      <img src="/posts/garments-digital/press-02.png" alt="3D garments scattered around the Garments Digital logo" />
    </>
  ),
} satisfies Post;
