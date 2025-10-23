import ToyCard from "../toyCard/ToyCard";

const PopularToys = ({ toys }) => {
  return (
    <section className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-[#403d39] text-center mb-8">
        <span className="text-base-content">Popular</span>{" "}
        <span className="text-base-content">Toys</span>
      </h2>
      <div className="grid grid-cols-3 gap-6">
        {toys.map((toy) => (
          <ToyCard key={toy.toyId} toy={toy}></ToyCard>
        ))}
      </div>
    </section>
  );
};

export default PopularToys;
