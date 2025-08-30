export const CryptocurrencyPortfolio = ()=>{
    return <div className="w-330 h-170 justify-around flex items-center ">
<div className="w-150 h-150 ">
    <img src="/images/img-portfolio.png" alt="" />
</div>
<div className="w-150 flex justify-around flex-col  h-150">
<span className=" text-white text-3xl">Cryptocurrency <span className="text-[#9AE39E] text-3xl">Portfolio</span></span> \
<p className="text-white text-5xl">Create your crypto portfolio</p>
<p className="text-5xl text-white">today with Cryps <span className="text-[#9AE39E]">Go</span>!</p>
<p className=" mt-5 text-xl text-[#808489]">Coinbase has a variety of features that make it the best <br />
place to start trading.</p>
<div className=" items-center flex  h-20 w-80 "><img width={40} src="/images/icon-wallet.svg" alt="" />   <span className=" text-white text-2xl">Manage your portfolio</span></div>
<div className=" items-center flex  h-20 w-80 "><img width={40} src="/images/icon-vault.svg" alt="" />    <span className=" text-white text-2xl">Vaul protection</span></div>
<div className=" items-center flex  h-20 w-80 "><img width={40} src="/images/icon-mobileapp.svg" alt="" /><span className=" text-white text-2xl">Mobile app</span></div>
</div>
    </div>

}