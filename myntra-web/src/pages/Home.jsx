function Home() {
  return (
    <div className="pt-20">

      {/* Top Banner */}
      <div className="w-full">
        <img
          src="https://assets.myntassets.com/w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/30/FE9FVVoE_eb95b4ae97294eca9dd7518ca88e85c4.jpg"
          alt="Banner"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Bottom Images */}
      <div className="grid grid-cols-1 md:grid-cols-2">

        <img
          src="https://assets.myntassets.com/w_490,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/30/6CHnPzIn_bfd3c5c69d864d38900efbc56cc117aa.jpg"
          alt="Left Banner"
          className="w-full h-auto object-cover"
        />

        <img
          src="https://assets.myntassets.com/w_490,c_limit,fl_progressive,dpr_2.0/assets/images/2026/JUNE/30/6qXhWKUQ_fef7bb8a08fa4c358a0628b873c5f28a.jpg"
          alt="Right Banner"
          className="w-full h-auto object-cover"
        />

      </div>

    </div>
  );
}

export default Home;