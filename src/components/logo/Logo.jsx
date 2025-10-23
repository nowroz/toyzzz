import { MdToys } from "react-icons/md";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <MdToys size={32} color="#2ec4b6"></MdToys>
      <h3 className="text-3xl font-bold">
        T<span className="text-[#8338ec]">o</span>y
        <span className="text-[#f72585]">zzz</span>{" "}
      </h3>
    </div>
  );
};

export default Logo;
