import ToyCard from "../toyCard/ToyCard";

const PopularToys = ({ toys }) => {
  return (
    <section className="container mx-auto mt-20 mb-40 px-4">
      <h2 className="text-3xl sm:text-4xl font-bold text-[#403d39] text-center mb-8">
        Popular Toys
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {toys.map((toy) => (
          <ToyCard key={toy.toyId} toy={toy}></ToyCard>
        ))}
      </div>
    </section>
  );
};

export default PopularToys;
