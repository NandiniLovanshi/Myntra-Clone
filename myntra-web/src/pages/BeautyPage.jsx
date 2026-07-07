function BeautyPage() {
  const categories = [
    {
      id: 1,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/27628948/2024/2/15/4017f7c9-3283-48e9-bce2-32333a03891d1708002993458Perfume1.jpg",
    },
    {
      id: 2,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/8667341/2025/6/3/f4bdfb5e-75c5-4953-b199-86fa3143106b1748950767068-Dove-Hair-Fall-Rescue-Shampoo-For-Weak-Hair-1-l-895174895076-1.jpg",
    },
    {
      id: 3,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2026/FEBRUARY/3/1LYeioNX_272bb3656fe949509287a4dd4215b92b.jpg",
    },
    {
      id: 4,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2024/JULY/31/dyc2QDvs_4d933f690f7e48e88cc1f3996da79330.jpg",
    },
    {
      id: 5,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/16900038/2023/9/6/daafe8b9-688b-4564-8b8b-25fc404a38511693992453638-Minimalist-Vitamin-B5-Lightweight--Oil-Free-Moisturizer---50-1.jpg",
    },
    {
      id: 6,
      image:
        "https://assets.myntassets.com/dpr_2,q_40,w_210,c_limit,fl_progressive/assets/images/2424217/2025/6/20/66f65efc-ce6f-4afe-b2fc-d32c36491d271750404464809-Soulflower-Rosemary-Essential-Oil-For-Hair-Growth-and-Hair-F-1.jpg",
    },
    {
      id: 7,
      image:
        "https://assets.myntassets.com/dpr_2,q_40,w_210,c_limit,fl_progressive/assets/images/2024/DECEMBER/9/rpJl8unW_3c462aaef66148739607e2a279b96b31.jpg",
    },
    {
      id: 8,
      image:
        "https://assets.myntassets.com/dpr_2,q_40,w_210,c_limit,fl_progressive/assets/images/2025/JANUARY/27/MeVc7hHr_3da271772dc54b0dbd38019c4c33df04.jpg",
    },
    {
      id: 9,
      image:
        "https://assets.myntassets.com/dpr_2,q_40,w_210,c_limit,fl_progressive/assets/images/2026/JANUARY/30/HrOYhKLQ_3f580653e76b430497275569470d032f.jpg",
    },
    {
      id: 10,
      image:
        "https://assets.myntassets.com/dpr_2,q_40,w_210,c_limit,fl_progressive/assets/images/17492630/2024/3/26/9f2dd6ee-c8e4-487f-bde7-7f915db3477f1711447606745-Lakme-9-to-5-Primer--Gloss-Nail-Color-6-ml---Red-Carnival-73-1.jpg",
    },
    {
      id: 11,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/32075820/2024/12/26/37493382-95a4-4c40-b5ec-8f298970c3181735192918318D-DIVINEhairextensionsforwomen5Clips22CurlyWavyHairExtension1.jpg",
    },
    {
      id: 12,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/OCTOBER/8/euV3ymOv_94acd45c91c246caac5872d012df59af.jpg",
    },
    {
      id: 13,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/APRIL/25/ZHVVG7Yr_b1cfea8673844f049a86905e710f997c.jpg",
    },
    {
      id: 14,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/OCTOBER/30/Oq0jBtOU_21006d9d7acc4bdf954292645180e258.jpg",
    },
    {
      id: 15,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/NOVEMBER/20/F5ky8tsn_6f0e490292f24bc6a5fc606acab0da82.jpg",
    },
    {
      id: 16,
      image:
        "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/JULY/22/DErYTdu8_a8f52604843a432e8cdf2a0c2671ce79.jpg",
    },
  ];

  return (
    <div className="pt-24 pb-10 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Beauty Collection
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {categories.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-lg cursor-pointer hover:scale-105 transition duration-300"
            >
              <img
                src={item.image}
                alt="Beauty"
                className="w-full object-cover"
              />
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default BeautyPage;