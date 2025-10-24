// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";
import SlideContent from "../slideContent/SlideContent";

const featuredToysId = [1, 2, 7, 8, 10];

const Slider = ({ toys }) => {
  const featuredToys = toys.filter((toy) => featuredToysId.includes(toy.toyId));

  return (
    <section className="container mx-auto my-20 mb-20 px-4">
      <Swiper pagination={true} modules={[Pagination]} className="w-full">
        {featuredToys.map((toy) => (
          <SwiperSlide>
            <SlideContent key={toy.toyId} toy={toy}></SlideContent>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Slider;
