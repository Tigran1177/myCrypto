export const Development = () => {
  return (
    <div className=" flex flex-col  items-center  justify-between w-330  h-380 ">
      <div className="flex w-180 flex-col justify-around items-center h-50  ">
        <div className="flex">
          <h1 className="text-3xl text-white">Development </h1>
          <span className="text-[#9AE39E] text-3xl">Timeline</span>
        </div>

        <div className="felx flex-wrap justify-center ml-5">
          <h1 className="text-4xl text-white">
            We can enter at any point or help you all the way through the
            development cycle.
          </h1>
        </div>
      </div>
      <div>
        <img width={900} src="/images/img-timeline.png" alt="" />
      </div>
      <div className=" flex rounded-xl justify-around items-center border-[#22262E] border-2 border-solid w-310 h-60 mt-10 bg-[#1B212A]">
<div>
    <span className=" text-4xl text-white">Powered by the Cryp <span className="text-[#9AE39E] text-4xl">Go </span>Platform</span>
    <p className=" text-xl mt-10 text-[#7A8387]">Our Products empower people to have sefer and more <br /> trustworthy expensive</p>
</div>
<div>
    <button className=" rounded-xl w-35 hover:bg-[#22262E] hover:border-[#9AE39E] border-2 border-solid cursor-pointer hover:text-[#9AE39E]  text-xl h-15 text-black  bg-[#9AE39E]">Get Started</button>
</div>
      </div>
    </div>
  );
};
