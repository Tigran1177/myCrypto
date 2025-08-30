export const Side = ()=>{
return (
    <div className="flex w-330 h-200 justify-evenly flex-col items-center  mt-40">
        <div className="flex items-center flex-col">

<span className="text-white text-2xl" >Always By <span className="text-[#9AE39E] text-2xl">Your Sidespan</span> </span>
<div className="w-10 h-1 bg-[#9AE39E] mt-5"></div>
<span className="text-white text-4xl mt-5">Be the first to use our Cryo <span className="text-[#9AE39E] text-4xl">Go</span>!</span>
        </div>
        <div className="w-300 flex items-center justify-around h-100 rounded-xl bg-[#1F2931]">
<div className="w-88 flex flex-col items-center justify-evenly h-65 ">
<img className=" rounded-full bg-[#30433A] w-13 " src="/images/icon-support.svg" alt="" />
<p className="text-3xl text-white">24/7 Support</p>
<span className="text-[#85888C] text-xl">Need help Get your request salved <br />
 quiclyvia support team</span>
</div>
<div className="w-88 flex flex-col items-center justify-evenly h-65 ">
<img className=" rounded-full bg-[#30433A] w-13 " src="/images/icon-community.svg" alt="" />
<p className="text-3xl text-white">Community</p>
<span className="text-xl text-[#85888C]">Join the conversations on our worldwide <br />
 OKEx communities</span>
</div>
<div className="w-88 flex flex-col items-center justify-evenly h-65 ">
<img className=" rounded-full bg-[#30433A] w-13 " src="/images/icon-academy.svg" alt="" />
<p className="text-3xl text-white">Academy</p>
<span className="text-[#85888C] text-xl">Learn blockchain and <br />

crypto for free</span>
</div>
        </div>
    </div>
)
}