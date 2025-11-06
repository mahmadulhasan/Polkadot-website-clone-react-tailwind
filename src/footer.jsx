import React from "react";

const Footer = () => {
  return (
    <div className="lg:p-15 p-8 min-h-screen py-5 bg-zinc-950 flex flex-col gap-10 items-center justify-center">
      <div className="w-full border rounded-xl overflow-hidden">
        <div className="w-full border-b py-2 px-4 flex items-center justify-between text-[1.5rem]">
          <span className="font-bold">ABC XYZ</span>
          <div className="md:flex hidden gap-2 items-center">
            <span>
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
                class="lucide lucide-github-icon lucide-github"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </span>
            <span>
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
                class="lucide lucide-youtube-icon lucide-youtube"
              >
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </span>
            <span>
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
                class="lucide lucide-twitter-icon lucide-twitter"
              >
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </span>
            <span>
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
                class="lucide lucide-instagram-icon lucide-instagram"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </span>
          </div>
        </div>
        <div className="border-b  py-2 px-4">
          <div className="py-5 text-center flex flex-wrap gap-5 items-center justify-around h-[70vh] overflow-y-auto scrollbar-hide">
            {/* Section 1 */}
            <div className="flex flex-col gap-3 lg:min-w-[350px] ">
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
        <div className="flex flex-wrap gap-5 py-3 px-4 items-center justify-between text-[#7b7b7b]">
          <div className="flex flex-wrap gap-2">
            <span className="">Web3 Foundation</span>
            <span className="">Legal Disclosures</span>
            <span className="">Privacy Policy</span>
            <span className="">Cookie Policy</span>
          </div>
          <span className="">© 2025</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
