function KidsPage() {
  const categories = [
    {
      id: 1,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/11/9/c22c8c4b-753a-4f90-8def-511d2ed6caf31604906586731-37-Essentials-EthnicWear.jpg",
    },
    {
      id: 2,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/11/9/353fd453-6a17-45b9-b3da-a3dfd88121a31604906586547-33-Essentials-Valuepacks.jpg",
    },
    {
      id: 3,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/11/9/c22c8c4b-753a-4f90-8def-511d2ed6caf31604906586731-37-Essentials-EthnicWear.jpg",
    },
    {
      id: 4,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/11/9/3df8a117-4db8-4cb6-ac0e-e60291d957241604906586646-35-Essentials-BabyCare.jpg",
    },
    {
      id: 5,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/11/9/efc4b19d-179f-4437-961c-839df50299a51604906586690-36-Essentials-Night_innerwear.jpg",
    },
    {
      id: 6,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/11/9/4e6eefd3-3355-4c1c-851e-48a49c97d5b31604906586407-30-Essentials-Onesies.jpg",
    },
    {
      id: 7,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/11/9/33368b8b-8702-4108-96a9-b8fa5b7ed36f1604906586455-31-Essentials-FlipFlop_sandals.jpg",
    },
    {
      id: 8,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/11/9/2ab2f5b3-441a-430c-a605-2ac9d06007c01604906586315-28-Essentials-Dresses.jpg",
    },
    {
      id: 9,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/11/9/c75a2039-4199-4174-b1b9-fecd30f7d3f91604906586359-29-Essentials-Tshirts_Tops.jpg",
    },
  ];

  return (
    <div className="pt-24 pb-10 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Kids Collection
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {categories.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-lg cursor-pointer hover:scale-105 transition duration-300"
            >
              <img
                src={item.image}
                alt="Kids Category"
                className="w-full object-cover"
              />
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default KidsPage;