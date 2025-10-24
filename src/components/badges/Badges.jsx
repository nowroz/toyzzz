import { PiCertificateFill } from "react-icons/pi";
import { RiRecycleFill } from "react-icons/ri";
import { SiHappycow } from "react-icons/si";
import { TbMoodKidFilled } from "react-icons/tb";

const Badges = () => {
  return (
    <section className="container mx-auto my-40 px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-6">
      <div className="flex flex-col items-center gap-4">
        <SiHappycow size={144} color="#9381ff"></SiHappycow>
        <h3 className="text-3xl font-semibold text-[#403d39]">Cruelty Free</h3>
      </div>
      <div className="flex flex-col items-center gap-4">
        <PiCertificateFill size={144} color="#ffca3a"></PiCertificateFill>
        <h3 className="text-3xl font-semibold text-[#403d39]">Certified</h3>
      </div>
      <div className="flex flex-col items-center gap-4">
        <TbMoodKidFilled size={144} color="#fe6d73"></TbMoodKidFilled>
        <h3 className="text-3xl font-semibold text-[#403d39]">
          Safe for Children
        </h3>
      </div>
      <div className="flex flex-col items-center gap-4">
        <RiRecycleFill size={144} color="#6a994e"></RiRecycleFill>
        <h3 className="text-3xl font-semibold text-[#403d39]">Sustainable</h3>
      </div>
    </section>
  );
};

export default Badges;
