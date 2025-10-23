import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const Newsletter = () => {
  const handleSubscribe = (event) => {
    event.preventDefault();

    event.target.reset();

    MySwal.fire({
      icon: "success",
      title: "Subscribed",
    });
  };

  return (
    <section className="container mx-auto my-40 px-4 flex flex-col items-center">
      <h2 className="text-4xl font-bold text-[#403d39] text-center mb-2">
        Subscribe to Our Newsletter
      </h2>
      <p className="text-lg font-normal text-[#463f3a] mb-8">
        Be the first to know about upcoming toys, sales, and events!
      </p>
      <form onSubmit={handleSubscribe} className="w-[50%]">
        <input
          className="w-[70%] border border-r-0 border-gray-300 rounded-l-4xl px-4 py-2 placeholder:text-gray-400 focus:outline-[#ffa5ab]"
          type="email"
          name="email"
          id="email"
          placeholder="Email"
          autoComplete="on"
          required
        />
        <button className="w-[30%] border border-l-0 border-[#ffa5ab] rounded-r-4xl bg-[#fb6f92] px-4 py-2 text-base font-bold text-white cursor-pointer hover:bg-[#ffa5ab] active:scale-[99%]">
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default Newsletter;
