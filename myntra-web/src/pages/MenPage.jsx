function MenPage() {
  const categories = [
    {
      id: 1,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/rYeRlm7e_00a87f485bc44141ada3b9e16e1f9755.png",
    },
    {
      id: 2,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/1EpWZQCo_d02f46472d184f37b1fd70bdce347c1b.png",
    },
    {
      id: 3,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/Ef1V9QwC_816229382e134526b8e835aa537587cf.png",
    },
    {
      id: 4,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/QLlvlbPQ_ba4ea11e95aa4d71804474126920a2df.png",
    },
    {
      id: 5,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/fFJeA5Yt_1f3d59bf20634ee18598a583a2172d7a.png",
    },
    {
      id: 6,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/MbPnykY5_9012548968ce47508874b9a2332c8622.png",
    },
    {
      id: 7,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/sg4ISxYs_8d10610107624b5db0192e9cf7868388.png",
    },
    {
      id: 8,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/54qa9W6W_dd7559f7da99402ebc53b137b76b5b92.png",
    },
    {
      id: 9,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/29/87RfHVoE_102fa23acf594a4cb4057662c4a8771b.png",
    },
    {
      id: 10,
      image:
        "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/30/Fl6G7BnA_eecf8d8bf96946a29626e3e59d383498.png",
    },
  ];

  return (
    <div className="pt-24 pb-10 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Men's Collection
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {categories.map((item) => (
            <div
              key={item.id}
              className="cursor-pointer overflow-hidden rounded-lg hover:scale-105 transition duration-300"
            >
              <img
                src={item.image}
                alt="Category"
                className="w-full object-cover"
              />
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default MenPage;