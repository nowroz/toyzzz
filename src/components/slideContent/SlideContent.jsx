import { Link } from "react-router";

const SlideContent = ({ toy }) => {
  const { toyId, pictureURL, toyName, description } = toy;

  return (
    <div className="flex items-center gap-10 p-20 ">
      <div className="w-[60%]">
        <h1 className="text-5xl font-extrabold text-[#4895ef] mb-8">
          Our Featured Toys
        </h1>
        <h2 className="text-4xl font-medium text-[#252422] mb-4">{toyName}</h2>
        <p className="text-lg text-[#403d39] mb-10">{description}</p>
        <Link
          to={`/toy-details/${toyId}`}
          className="btn bg-[#f72585] font-bold text-white"
        >
          Learn More
        </Link>
      </div>
      <img className="w-[40%] h-auto rounded-2xl" src={pictureURL} alt="" />
    </div>
  );
};

export default SlideContent;
