import { MdToys } from "react-icons/md";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <MdToys size={28} color="#ef233c"></MdToys>
      <h3 className="text-3xl font-bold">
        T<span className="text-accent">o</span>y
        <span className="text-secondary">zzz</span>{" "}
      </h3>
    </div>
  );
};

export default Logo;
