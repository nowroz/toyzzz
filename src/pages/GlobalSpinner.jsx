import { Bars } from "react-loader-spinner";

const GlobalSpinner = () => {
  return (
    <section className="container mx-auto px-4 py-20 flex items-center justify-center">
      <Bars color="#ef233c"></Bars>
    </section>
  );
};

export default GlobalSpinner;
