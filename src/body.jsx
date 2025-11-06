import React from "react";

const Body = () => {
  return (
    <div className="">
      <div className="relative flex flex-col gap-5 justify-end md:p-15 p-10  min-h-screen overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover -z-10"
          src="https://asset-cdn.kaanch.com/Kaanch%20Footage.mp4"
          autoPlay
          loop
          muted
        ></video>

        {/* Gradient overlay (optional, for better text visibility) */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-400/20 to-zinc-950 -z-10"></div>

        {/* Content */}
        <h1 className="text-[4rem] font-bold leading-[3.5rem] text-white">
          Built for <br /> <sapn className="text-cyan-500"> the billions</sapn>
        </h1>
        <span className="text-[1.3rem] font-[300] text-white">
          Polkadot is the most scalable, secure, and resilient blockchain
          platform— <br /> designed to bring Web3 to the world.
        </span>
        <div className="flex md:gap-5 gap-1 pb-20 md:pb-0">
          <div className="bg-red-600 py-2 md:px-5 px-2 rounded-md whitespace-nowrap md:text-[1.1rem] font-semibold hover:bg-red-700 cursor-pointer">
            JOIN THE COMMUNITY
          </div>
          <div className="bg-green-600 py-2 md:px-5 px-2 rounded-md whitespace-nowrap md:text-[1.1rem] font-semibold hover:bg-green-700 cursor-pointer">
            START BUILDING
          </div>
        </div>
      </div>

      <div className="min-h-screen py-5 bg-zinc-950 flex flex-col gap-10 items-center justify-center">
        <div className="flex flex-col text-centre">
          <span className="text-[3rem]  text-center">
            Power without permission
          </span>
          <span className="text-lg  text-center">
            Every protocol upgrade, treasury decision, and network direction is
            determined transparently by DOT holders
          </span>
          <span className="text-lg  text-center">
            —the largest decentralized collective in Web3.
          </span>
        </div>

        <div className="flex flex-wrap gap-5  items-center justify-center">
          <div className="flex flex-col gap-3 rounded-2xl p-5 border max-w-[400px]">
            <span className="text-3xl hover:text-red-500 cursor-pointer">
              Just getting started?
            </span>
            <div className="flex gap2 items-center">
              <span>
                Learn how DOT gives you a voice—and powers everything in the
                Polkadot ecosystem
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100"
                height="100"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-arrow-right-icon lucide-arrow-right"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl p-5 border max-w-[400px]">
            <span className="text-3xl hover:text-red-500 cursor-pointer">
              Ready to build?
            </span>
            <div className="flex gap2 items-center">
              <span>
                Spin up a custom blockchain in minutes, or build the app of your
                dreams.
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100"
                height="100"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl p-5 border max-w-[400px]">
            <span className="text-3xl hover:text-red-500 cursor-pointer">
              Want to connect?
            </span>
            <div className="flex gap2 items-center">
              <span>
                Join the community shaping the next generation of Web3—open,
                onchain, and unstoppable.
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100"
                height="100"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-arrow-right-icon lucide-arrow-right"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="flex lg:flex-row flex-col w-full justify-between lg:p-15 p-5 min-h-screen bg-linear-to-t from-zinc-950 via-cyan-600 to-zinc-950 ">
        <div className="flex flex-col">
          <span className="text-[40px] font-[500]">
            Unstoppable <br /> momentum
          </span>
          <span className="text-[17px] font-[300]">
            Real projects, real value, real adoption <br /> —demonstrating the
            future is already here.
          </span>
        </div>
        <div className="flex flex-wrap gap-5 h-full justify-center">
          <div className="flex flex-col gap-5 ">
            <div className="lg:w-[400px] md:w-[300px] w-full flex flex-col p-5  h-fit rounded-xl bg-zinc-950">
              <img
                src="https://cdn.sanity.io/images/qf32zgfm/production/3bd952e88c9e597fca4d8cadb7af40c6231d0825-640x640.gif?fm=webp&fit=max"
                alt=""
                className="h-[50px] w-[50px] rounded-md"
              />
              <span className="text-[1.7rem] font-semibold">623k+ Max TPS</span>
              <span>Unparalleled scale</span>
              <div className="flex gap-2 items-center py-5">
                <span className="text-[1.1rem]">Source</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </div>
            </div>

            <div className="lg:w-[400px] md:w-[300px] w-full flex flex-col p-5  h-fit rounded-xl bg-zinc-950">
              <span className="text-[1.7rem] font-semibold">300+ projects</span>
              <span>in the Polkadot ecosystem</span>
            </div>

            <div className="lg:w-[400px] md:w-[300px] w-full flex flex-col p-5  h-fit rounded-xl bg-zinc-950">
              <img
                src="https://cdn.sanity.io/images/qf32zgfm/production/717320778515299871f1d336972b9b82b6fcfbff-640x640.gif?fm=webp&fit=max"
                alt=""
                className="h-[50px] w-[50px] rounded-md"
              />
              <span className="text-[1.7rem] font-semibold">
                1.5 million DAO Members
              </span>
              <span>represented by total onchain wallets</span>
              <div className="flex gap-2 items-center py-5">
                <span className="text-[1.1rem]">Source</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="lg:w-[400px] md:w-[300px] w-full flex flex-col p-5 h-fit rounded-xl bg-zinc-950">
              <img
                src="https://cdn.sanity.io/images/qf32zgfm/production/f179709cc4c61e6fb514b80433dbd7dc5f19f249-228x88.svg"
                alt=""
                className="h-[150px] w-[300px] rounded-md"
              />
              <span className="text-[1.7rem] font-semibold">$5.1 billion</span>
              <span>staked economic security</span>
            </div>
            <div className="lg:w-[400px] md:w-[300px] w-full flex flex-col p-5  h-fit rounded-xl bg-zinc-950">
              <span className="text-[1.7rem] font-semibold">
                185 Nakomoto Coefficient
              </span>
              <span>proving unparalleled resilience</span>
              <div className="flex gap-2 items-center py-5">
                <span className="text-[1.1rem]">Source</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:p-15 p-8 min-h-screen py-5 bg-zinc-950 flex flex-col gap-10 items-center justify-center">
        <span className="text-[40px] font-[500]">
          Where ideas scale globally
        </span>
        <span className="text-[1.1rem]">
          Polkadot gives builders the decentralized tools and community to turn
          breakthrough ideas into real-world impact.
        </span>
        <div className="w-full flex flex-col gap-5 py-5">
          <div className="relative rounded-xl w-full overflow-hidden h-100 border ">
            <img
              src="https://cdn.sanity.io/images/qf32zgfm/production/05f1cb370a6841edf6af7799bfcdd0877e3b19c5-1500x500.png?fm=webp&fit=max"
              alt=""
              className="w-full h-full transform duration-300 hover:scale-110"
            />
            <div className="absolute flex flex-col bottom-3 left-3">
              <span className="text-[1.6rem] font-semibold">FIFA Rivals</span>
              <span>Mobile game</span>
            </div>
          </div>

          <div className="flex md:flex-row flex-col gap-5">
            <div className="relative rounded-xl w-full overflow-hidden h-100 border ">
              <img
                src="https://cdn.sanity.io/images/qf32zgfm/production/cf10dc82dcd4e05176b9ed1842886b302cd48991-1528x1144.png?fm=webp&fit=max"
                alt=""
                className="w-full h-full transform duration-300 hover:scale-110"
              />
              <div className="absolute flex flex-col bottom-3 left-3">
                <span className="text-[1.6rem] font-semibold">
                  Hydration Omnipool
                </span>
                <span>DEX for low-slippage trades</span>
              </div>
            </div>
            <div className="relative rounded-xl w-full overflow-hidden h-100 border ">
              <img
                src="https://cdn.sanity.io/images/qf32zgfm/production/938683b45533ad0afa465ca0cedd89884eb0874e-1528x1144.png?fm=webp&fit=max"
                alt=""
                className="w-full h-full transform duration-300 hover:scale-110"
              />
              <div className="absolute flex flex-col bottom-3 left-3">
                <span className="text-[1.6rem] font-semibold">Acurast</span>
                <span>Provide compute & earn rewards​​​​‌‌</span>
              </div>
            </div>
          </div>

          <div className="relative rounded-xl w-full overflow-hidden h-100 border ">
            <img
              src="https://cdn.sanity.io/images/qf32zgfm/production/0c2db0a750e31d0f7344ae842b1cfc17ac2a2dee-1528x1144.png?fm=webp&fit=max"
              alt=""
              className="w-full h-full transform duration-300 hover:scale-110"
            />
            <div className="absolute flex flex-col bottom-3 left-3">
              <span className="text-[1.6rem] font-semibold">NFL Rivals</span>
              <span>Digital collectible card game</span>
            </div>
          </div>

          <div className="flex md:flex-row flex-col gap-5">
            <div className="relative rounded-xl w-full overflow-hidden h-100 border ">
              <img
                src="https://cdn.sanity.io/images/qf32zgfm/production/51956741207f0404b7feab568651c91fb8309276-1528x1144.png?fm=webp&fit=max"
                alt=""
                className="w-full h-full transform duration-300 hover:scale-110"
              />
              <div className="absolute flex flex-col bottom-3 left-3">
                <span className="text-[1.6rem] font-semibold">BiFrost</span>
                <span>Liquid staking</span>
              </div>
            </div>
            <div className="relative rounded-xl w-full overflow-hidden h-100 border ">
              <img
                src="https://cdn.sanity.io/images/qf32zgfm/production/25c28797772a372b0132f98f0215cadc0da90416-1528x1144.png?fm=webp&fit=max"
                alt=""
                className="w-full h-full transform duration-300 hover:scale-110"
              />
              <div className="absolute flex flex-col bottom-3 left-3">
                <span className="text-[1.6rem] font-semibold">Hyperbridge</span>
                <span>Multichain bridge</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-1 w-full items-center">
          <div className="h-0.5 bg-gray-500 w-full"></div>
          <span className="py-2 px-3 border rounded-xl text-[1.3rem] whitespace-nowrap">
            Explore Dapps
          </span>
          <div className="h-0.5 bg-gray-500 w-full"></div>
        </div>
      </div>

      <div className="min-h-screen py-5 bg-zinc-950 flex flex-col gap-10 items-center justify-center">
        <div className="flex flex-col text-centre">
          <span className="text-[3rem]  text-center">
            Build the Web3 future
          </span>
          <span className="text-lg  text-center">
            Join a global community of builders, creators, and visionaries
            pushing boundaries. If you're bold enough to build it, Polkadot is
            here for it.
          </span>
          <span className="text-lg  text-center">
            —the largest decentralized collective in Web3.
          </span>
        </div>

        <div className="flex flex-wrap gap-5  items-center justify-center">
          <div className="flex flex-row gap-3 rounded-2xl p-5 border max-w-[400px] items-center">
            <img
              src="https://cdn.sanity.io/images/qf32zgfm/production/3140581e2f95bb9d16b9bcfaa9215d2e94371461-32x32.svg"
              alt=""
              className="h-[30px] w-[30px]"
            />
            <span className="text-2xl hover:text-red-500 cursor-pointer">
              GET STARTED
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-right-icon lucide-arrow-right"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </div>
          <div className="flex flex-row gap-3 rounded-2xl p-5 border max-w-[400px] items-center">
            <img
              src="https://cdn.sanity.io/images/qf32zgfm/production/b0b6713df8db83e74e3664724de3bc9b931f8177-33x32.svg"
              alt=""
              className="h-[30px] w-[30px]"
            />
            <span className="text-2xl hover:text-red-500 cursor-pointer">
              START BUILDING
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </div>
          <div className="flex flex-row gap-3 rounded-2xl p-5 border max-w-[400px] items-center">
            <img
              src="https://cdn.sanity.io/images/qf32zgfm/production/57cd8e56afb9bbd9cb03b553ef2ce8c1ed0c9874-33x32.svg"
              alt=""
              className="h-[30px] w-[30px]"
            />
            <span className="text-2xl hover:text-red-500 cursor-pointer">
              EXPLORE FUNDING
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-right-icon lucide-arrow-right"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default Body;
