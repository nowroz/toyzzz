import { useLoaderData } from "react-router";
import PopularToys from "../components/popularToys/PopularToys";
import Slider from "../components/slider/Slider";
import Badges from "../components/badges/Badges";

const Home = () => {
  const toys = useLoaderData();

  return (
    <>
      <Slider toys={toys}></Slider>
      <PopularToys toys={toys}></PopularToys>
      <Badges></Badges>
    </>
  );
};

export default Home;
