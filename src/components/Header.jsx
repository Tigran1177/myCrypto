import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';



export const Header = () => {
  return (
    <div className=" fixed bg-[#000510] w-350  h-30  flex justify-around items-center ">
      <div>
        <h1 className=" text-white text-5xl cursor-pointer">
          {" "}
          <svg className="inline w-10 h-10 text-white"

            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            fill="currentColor"
            class="bi bi-gem"
            viewBox="0 0 16 16"
          >
            <path d="M3.1.7a.5.5 0 0 1 .4-.2h9a.5.5 0 0 1 .4.2l2.976 3.974c.149.185.156.45.01.644L8.4 15.3a.5.5 0 0 1-.8 0L.1 5.3a.5.5 0 0 1 0-.6zm11.386 3.785-1.806-2.41-.776 2.413zm-3.633.004.961-2.989H4.186l.963 2.995zM5.47 5.495 8 13.366l2.532-7.876zm-1.371-.999-.78-2.422-1.818 2.425zM1.499 5.5l5.113 6.817-2.192-6.82zm7.889 6.817 5.123-6.83-2.928.002z" />
          </svg>
          Cryp <span className="text-[#9AE39E]">go</span>{" "}
        </h1>
      </div>
      <div className="flex justify-around w-150 ">
        {" "}
        <p className=" text-white hover:text-[#9AE39E] cursor-pointer">Buy & Sell</p>{" "}
        <p className=" text-white hover:text-[#9AE39E] cursor-pointer">Development</p>{" "}
        <p className=" text-white hover:text-[#9AE39E] cursor-pointer">Work</p>{" "}
        <p className=" text-white hover:text-[#9AE39E] cursor-pointer">Portfolio</p>{" "}
        <p className=" text-white hover:text-[#9AE39E] cursor-pointer">Upgrade</p>{" "}
        <p className=" text-white hover:text-[#9AE39E] cursor-pointer">Docs</p>{" "}
      </div>
      <div className="w-48 flex justify-between">
          <SignedOut>
        <SignInButton />
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
        <button className="p-4 pt-2 pb-2 border-[#9AE39E] border-2 border-solid cursor-pointer hover:bg-[#9AE39E] hover:text-black text-[#9AE39E]  ">Sign In</button>
        <button className="p-4 pt-2 pb-2 border-[#9AE39E] border-2 border-solid cursor-pointer hover:bg-white hover:text-[#9AE39E]  bg-[#9AE39E]">Sign Up</button>
      </div>
    </div>
  );
};
