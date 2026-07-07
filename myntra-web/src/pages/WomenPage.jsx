function WomenPage() {
  const categories = [
    {
      id: 1,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/uQh458Jw_f0f1e39c36c74cfcbe07ec8a655c206c.png",
    },
    {
      id: 2,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/N6uxdKno_0e95618f46eb4215b100222fa002f1ed.png",
    },
    {
      id: 3,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/FePT3Nad_7a317597ae4f423591445d2f4bc41e9e.png",
    },
    {
      id: 4,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/2XL5RJyL_15fe054e07c14c3e81f62e914e4b8ead.png",
    },
    {
      id: 5,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/Dz0ikDL2_138fde27a4874965b64e63967660a67d.png",
    },
    {
      id: 6,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/Aaw48Qc8_83484028f70a4131be64dd6ddb19b688.png",
    },
    {
      id: 7,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/Igg2WHqE_f286b4c3789e4ed2adf55b7120654575.png",
    },
    {
      id: 8,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/N17KylIC_c25540d8b9644fd68427c9666ed18e70.png",
    },
    {
      id: 9,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/30/0zhddaR3_a0d546cb2efd420abcbca803aad121fd.png",
    },
    {
      id: 10,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/1zoEXyhF_bd88a5dfed8241c7b6d04d10fc035eca.png",
    },
    {
      id: 11,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/CppVDXfF_a0edf28d166745759a11054c0ecfce61.png",
    },
  ];

  return (
    <div className="pt-24 pb-10 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Women's Collection
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {categories.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-lg cursor-pointer hover:scale-105 transition duration-300"
            >
              <img
                src={item.image}
                alt="Women's Category"
                className="w-full object-cover"
              />
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default WomenPage;