import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed w-full md:px-15 px-5 pt-5 z-999">
      <div
        className={`flex items-center justify-end gap-5 font-bold text-2xl  text-[#73f6fd] transform transition-all duration-700 ${
          open ? "-translate-x-[90%]" : ""
        }`}
      >
        <div className="bg-linear-to-r from-zinc-950/10  via-zinc-400/80 to-zinc-950/10  flex gap-3 items-center py-3 px-10">
        <span
          className={`cursor-pointer transform transition-all duration-1000  ${
            open ? "rotate-y-180" : ""
          }`}
          onClick={() => setOpen(!open)}
        >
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
            class="lucide lucide-rewind-icon lucide-rewind"
          >
            <path d="M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" />
            <path d="M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" />
          </svg>
        </span>
        <span className="cursor-pointer" onClick={() => setOpen(!open)}>
          NAVBAR
        </span>
        </div>
      </div>

      <div
        className={`absolute top-0 right-0 w-screen h-screen bg-radial-[at_50%_75%] from-zinc-700 via-zinc-800 to-zinc-900 to-90% md:p-15 p-8 transition-all duration-700 ease-in-out ${
          open
            ? "[clip-path:circle(150%_at_100%_0)]"
            : "[clip-path:circle(0%_at_100%_0)]"
        } `}
      >
        <div
          className={`flex items-center justify-end gap-5 cursor-pointer font-bold text-2xl text-[#73f6fd] transform transition-all duration-700 ${
            open ? "-translate-x-[60%] md:-translate-x-[75%] lg:-translate-x-[90%]" : ""
          }`}
          onClick={() => setOpen(!open)}
        >
          <span
            className={` transform transition-all duration-1000 ${
              open ? "rotate-y-180" : ""
            }`}
          >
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
              class="lucide lucide-rewind-icon lucide-rewind"
            >
              <path d="M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" />
              <path d="M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" />
            </svg>
          </span>
          <span className="">NAVBAR</span>
        </div>

        <div className="py-5 w-full flex flex-wrap gap-5 items-center justify-around h-[70vh] overflow-y-auto scrollbar-hide">
          {/* Section 1 */}
          <div className="flex flex-col gap-3 lg:min-w-[350px]">
            <span className="text-lg font-bold underline cursor-pointer">
              Developers
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Documentation
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              API Reference
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              SDKs & Tools
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              GitHub Repositories
            </span>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col gap-3 lg:min-w-[350px]">
            <span className="text-lg font-bold underline cursor-pointer">
              Ecosystem
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Projects & Partners
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Community Grants
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Parachains
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Events & Meetups
            </span>
          </div>

          {/* Section 3 */}
          <div className="flex flex-col gap-3 lg:min-w-[350px]">
            <span className="text-lg font-bold underline cursor-pointer">
              Network
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Explorer
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Validators
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Staking Dashboard
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Governance
            </span>
          </div>

          {/* Section 4 */}
          <div className="flex flex-col gap-3 lg:min-w-[350px]">
            <span className="text-lg font-bold underline cursor-pointer">
              Community
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Join Discord
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Follow on Twitter
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Reddit Discussions
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Blog & News
            </span>
          </div>

          {/* Section 5 */}
          <div className="flex flex-col gap-3 lg:min-w-[350px]">
            <span className="text-lg font-bold underline cursor-pointer">
              Resources
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Whitepaper
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Brand Assets
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Press Kit
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Media Inquiries
            </span>
          </div>

          {/* Section 6 */}
          <div className="flex flex-col gap-3 lg:min-w-[350px]">
            <span className="text-lg font-bold underline cursor-pointer">
              About
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Our Mission
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Team
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Careers
            </span>
            <span className="text-md transform hover:translate-x-0.5 hover:font-semibold cursor-pointer">
              Contact Us
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
