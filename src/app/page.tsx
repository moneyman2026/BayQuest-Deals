import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Categories } from "@/components/home/Categories";
import { FeaturedVideos } from "@/components/home/FeaturedVideos";
import { Benefits } from "@/components/home/Benefits";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Categories />
      <FeaturedVideos />
      <Benefits />
    </>
  );
}
