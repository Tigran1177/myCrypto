export const BuySell = () => {
  return (
    <div className="flex justify-around mt-20 w-330 ml-20 h-200 ">
      <div className="flex flex-col h-200">
        <div className="w-100 h-100  mt-30 flex flex-col justify-around ">
          <div>
            <img className=" inline-block " src="/images/icon-bag.svg" alt="" />
            <span className=" text-white text-3xl">
              Crypto on the <span className="text-[#9AE39E] text-3xl">Go</span>
            </span>
          </div>
          <h1 className=" text-white text-7xl">
            Buy and Sell <span className="text-[#9AE39E] text-7xl">Crypto</span>{" "}
            of your <span className="text-[#9AE39E] text-7xl">choice</span>!
          </h1>
          <div className="flex justify-around w-100 ">
            <button className="w-40 rounded-lg cursor-pointer h-12 bg-[#9AE39E]">
              Buy Crypto{" "}
            </button>
            <button className="w-40 rounded-lg cursor-pointer h-12 text-[#9AE39E] border-[#9AE39E] border-solid border-2">
              Sell Crypto
            </button>
          </div>
        </div>
        <div className=" mt-10  w-120 h-30  flex justify-around">
          <div className="w-50 h-30 flex flex-wrap ">
            <svg
              className="text-[#828589]  mt-10   inline"
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              fill="currentColor"
              class="bi bi-google-play"
              viewBox="0 0 16 16"
            >
              <path d="M14.222 9.374c1.037-.61 1.037-2.137 0-2.748L11.528 5.04 8.32 8l3.207 2.96zm-3.595 2.116L7.583 8.68 1.03 14.73c.201 1.029 1.36 1.61 2.303 1.055zM1 13.396V2.603L6.846 8zM1.03 1.27l6.553 6.05 3.044-2.81L3.333.215C2.39-.341 1.231.24 1.03 1.27" />
            </svg>
            <span className="mt-15` text-[#828589]">Ndroid App On</span>
            <span className="text-3xl text-[#828589] mt-[-30px] inline ml-15 ">Google Play</span>
          </div>
          <div className="w-50 h-30 flex flex-wrap ">
            <svg
              className="text-[#828589] mt-10  inline"
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              
              height="40"
              fill="currentColor"
              class="bi bi-apple"
              viewBox="0 0 16 16"
            >
              <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
              <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
            </svg>
            <span className="mt-10 text-[#828589]">Download In De</span>
            <span className=" text-[#828589] inline mt-[-30px] text-3xl ml-15 ">App Store</span>
          </div>
        </div>
      </div>
      <div className="">
        <img className="mt-18" width={800} src="/images/banner-image.png" alt="" />
      </div>
    </div>
  );
};
