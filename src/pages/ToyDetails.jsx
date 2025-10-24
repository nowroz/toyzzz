import { FaStar } from "react-icons/fa";
import { IoPricetag } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { useLoaderData, useParams } from "react-router";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const ToyDetails = () => {
  const { id } = useParams();
  const toys = useLoaderData();

  const selectedToyId = parseInt(id);
  console.log(selectedToyId);

  const selectedToy = toys.find((toy) => toy.toyId === selectedToyId);

  console.log(selectedToy);

  const {
    toyName,
    sellerName,
    sellerEmail,
    price,
    rating,
    availableQuantity,
    description,
    pictureURL,
    subCategory,
  } = selectedToy;

  const handleTryNow = (event) => {
    event.preventDefault();

    MySwal.fire({
      icon: "success",
      title: "Received",
      text: "We have received your request. The seller will contact you soon.",
    });

    event.target.reset();
  };

  return (
    <section className="container mx-auto px-4 py-20">
      <title>{`Toyzzz | ${toyName}`}</title>
      <div className="flex flex-col lg:flex-row items-start gap-8">
        <img
          className="w-full lg:w-[40%] h-auto rounded-2xl"
          src={pictureURL}
          alt=""
        />
        <div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#252422] mb-3">
            {toyName}
          </h2>
          <h4 className="text-base sm:text-xl text-gray-600 mb-2">
            Seller:{" "}
            <span className="text-[#fb5607] font-semibold">{sellerName}</span>
          </h4>
          <h4 className="text-base font-normal text-gray-500 flex items-center gap-1 mb-6">
            <MdEmail></MdEmail>
            Email: {sellerEmail}
          </h4>
          <div className="p-6 sm:w-max rounded-2xl shadow flex flex-col sm:flex-row items-center gap-6 sm:gap-20 mb-5">
            <div className="w-full flex sm:flex-col justify-between items-center sm:items-start gap-2">
              <FaStar size={28} color="#ffbd00"></FaStar>
              <h3 className="text-2xl sm:text-4xl font-bold text-[#403d39]">
                {rating}
              </h3>
            </div>
            <div className="w-full flex sm:flex-col justify-between items-center sm:items-start gap-2">
              <IoPricetag size={28} color="#57cc99"></IoPricetag>
              <h3 className="text-2xl sm:text-4xl font-bold text-[#403d39]">
                ${price}
              </h3>
            </div>
            <div className="w-full flex sm:flex-col justify-between items-center sm:items-start gap-2">
              <h4 className="text-xl font-semibold text-[#00b4d8]">Qty</h4>
              <h3 className="text-2xl sm:text-4xl font-bold text-[#403d39]">
                {availableQuantity}
              </h3>
            </div>
          </div>
          <h4 className="w-max px-4 py-1 rounded-2xl shadow text-base text-gray-500 mb-4">
            Category: <span className="font-bold">{subCategory}</span>
          </h4>
          <p className="text-base font-normal text-gray-500">{description}</p>

          <form
            onSubmit={handleTryNow}
            className="my-10 p-6 border border-gray-200 rounded-2xl shadow-lg"
          >
            <fieldset className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="name" className="text-sm text-gray-500">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Name"
                  autoComplete="on"
                  required
                  className="border border-gray-300 rounded-xl px-3 py-1 placeholder:text-gray-400 focus:outline-gray-400"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm text-gray-500">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email"
                  autoComplete="on"
                  required
                  className="border border-gray-300 rounded-xl px-3 py-1 placeholder:text-gray-400 focus:outline-gray-400"
                />
              </div>
              <div className="flex flex-col gap-1">
                <button className="btn bg-[#6b88ef] rounded-xl font-bold text-white">
                  Try Now
                </button>
              </div>
            </fieldset>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ToyDetails;
