import { FaDollarSign, FaStar } from "react-icons/fa";

const ToyCard = ({ toy }) => {
  const { pictureURL, toyName, rating, availableQuantity, price } = toy;

  return (
    <div className="border border-gray-100 rounded-2xl shadow p-6 flex flex-col">
      <img className="w-full h-auto rounded-xl mb-6" src={pictureURL} alt="" />
      <h3 className="text-xl font-semibold mb-3">{toyName}</h3>
      <h4 className="text-sm font-normal mb-4">
        In Stock: {availableQuantity}
      </h4>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <FaStar color="#c86bfa"></FaStar>
          <h4 className="text-base font-semibold">{rating}</h4>
        </div>
        <div className="flex items-center p-3 shadow rounded-2xl">
          <FaDollarSign color="#ff5a00"></FaDollarSign>
          <h4 className="text-base font-bold">{price}</h4>
        </div>
      </div>
      <button className="btn bg-[#c86bfa] text-white self-center">
        View More
      </button>
    </div>
  );
};

export default ToyCard;
