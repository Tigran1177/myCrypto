export const Portfolio = () => {
  return (
    <div className=" justify-around w-330 h-200 mt-30 flex ">
      <div className=" mt-20  flex flex-col">
        <div className="  flex flex-col flex-wrap w-110 h-30 ">
          <p className=" text-white text-2xl">
            Work With <span className="text-[#9AE39E]"> Us</span>
          </p>
          <h1 className=" text-white text-4xl">
            Successfully launch your blockchain project.
          </h1>
        </div>
        <div className="w-110 h-55 mt-5 flex justify-between flex-wrap">
          <div className=" flex flex-wrap justify-between w-50 h-25 ">
            <img
              className=" h-13 mt-5 inline-block"
              src="/images/icon-consulting.svg"
              alt=""
            />
            <span className=" text-white mt-[-60px] ml-15 text-2xl">
              BlockChain
            </span>
            <span className=" text-white mt-[-40px] ml-15 text-2xl">
              Constuling
            </span>
          </div>
          <div className="w-50 h-25 flex flex-wrap  ">
            <img
              className=" inline-block h-13 mt-5"
              src="/images/icon-blockchain.svg"
              alt=""
            />
            <span className=" text-white text-2xl mt-5 ml-2">Blockcain </span>
            <span className=" text-white text-2xl ml-15 mt-[-40px] ">
              Solutions{" "}
            </span>
          </div>
          <div className="w-50 flex flex-wrap h-25 ">
            <img
              className=" inline-block h-13 mt-5"
              src="/images/icon-Services.svg"
              alt=""
            />
            <span className=" text-white text-2xl mt-5 ml-2">Custom </span>
            <span className=" text-white text-2xl ml-15 mt-[-40px]">
              Development
            </span>
          </div>
        </div>
      </div>
      <div>
        <img src="/images/img-work-with-us.png" alt="" />
      </div>
    </div>
  );
};
