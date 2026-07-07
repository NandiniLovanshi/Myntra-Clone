function HomePage() {
  const categories = [
    {
      id: 1,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/14324350/2024/7/23/853cf59d-2c52-4804-a890-4a6c54745d711721728450491-DREAM-WEAVERZ-Navy-Blue-Kids-Cotton-220-TC-Double-Queen-Beds-3.jpg",
    },
    {
      id: 2,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2026/JUNE/3/vmQANZbz_1d3f7df173c44f8193108320d7f3ee1e.jpg",
    },
    {
      id: 3,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/29924243/2024/6/8/013aa30c-ab17-4a68-b81b-2ec2c9e281ec1717787203045Packof1DoorCurtain1.jpg",
    },
    {
      id: 4,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/18810592/2022/6/21/2cda324b-50d4-4e5d-a07b-bcb76e496f541655829027631Doormats1.jpg",
    },
    {
      id: 5,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2026/JANUARY/23/7feRFJBz_5a8633049cc04d6bb70e3c68b0090210.jpg",
    },
    {
      id: 6,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/AUGUST/18/cI9aoxhF_57a14e5b388c47c6b3af5a9454780c7d.jpg",
    },
    {
      id: 7,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/FEBRUARY/18/wljkSzf7_62da365575a6412e885e0098909755d4.jpg",
    },
    {
      id: 8,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2026/JANUARY/20/LRO28dib_a5b7f0dabb3c4503b3354545c3e963b1.jpg",
    },
    {
      id: 9,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/DECEMBER/4/jdEDpbu2_9ad0e1c7b7af4e63aadbf4ed2b610ebc.jpg",
    },
    {
      id: 10,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/15233896/2021/8/23/56d7b027-1646-442f-b425-7e50b17b26121629724025785ArtificialFlowersandPlants1.jpg",
    },
    {
      id: 11,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/DECEMBER/6/hgIt0eO0_64c4742825284e80806efb330e068534.jpg",
    },
    {
      id: 12,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2026/JUNE/4/767xLcJW_6a3ef56e51c64bb3a51a4c0b35082bc4.jpg",
    },
    {
      id: 13,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2026/JANUARY/24/NFrSgl6j_58ae7c250b8b4ab280e033514ad29d6d.jpg",
    },
    {
      id: 14,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2026/APRIL/14/1nv2V23k_577790040a40425b8e026a72df8cea1c.jpg",
    },
  ];

  return (
    <div className="pt-24 pb-10 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Home & Living
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {categories.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-lg cursor-pointer hover:scale-105 transition duration-300"
            >
              <img
                src={item.image}
                alt="Home & Living"
                className="w-full object-cover"
              />
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default HomePage;