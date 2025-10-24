import { Link } from "react-router";

const SlideContent = ({ toy }) => {
  const { toyId, pictureURL, toyName, description } = toy;

  return (
    <div className="flex flex-col-reverse lg:flex-row items-center gap-10 px-4 md:px-10 py-16">
      <div className="lg:w-[60%] text-center lg:text-left">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#4895ef] mb-8">
          Our Featured Toys
        </h1>
        <h2 className="text-2xl sm:text-4xl font-medium text-[#252422] mb-4">
          {toyName}
        </h2>
        <p className="text-base sm:text-lg text-[#403d39] mb-10">
          {description}
        </p>
        <Link
          to={`/toy-details/${toyId}`}
          className="btn bg-[#f72585] font-bold text-white"
        >
          Learn More
        </Link>
      </div>
      <img
        className="w-full sm:w-[80%] lg:w-[40%] h-auto rounded-2xl"
        src={pictureURL}
        alt=""
      />
    </div>
  );
};

export default SlideContent;
