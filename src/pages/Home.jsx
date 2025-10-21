import { useLoaderData } from "react-router";
import PopularToys from "../components/popularToys/PopularToys";

const Home = () => {
  const toys = useLoaderData();

  return (
    <>
      <PopularToys toys={toys}></PopularToys>
    </>
  );
};

export default Home;
