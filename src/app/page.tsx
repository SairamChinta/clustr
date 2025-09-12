"use client"
import { FaGithubSquare } from "react-icons/fa";
import { PiArrowFatUp } from "react-icons/pi";
import { FaRegCopy } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
import Link from "next/link";
import { useRouter } from 'next/navigation';

export default function Home() {
const router = useRouter(); // Initialize the router

  // This function will handle the navigation
  const handleNavigation = () => {
    router.push('/signup');
  };
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <section className="p-2 h-[70vh]">
        <div className=" rounded-xl min-h-[120vh] p-10 w-full [background-image:linear-gradient(to_top,#fddb92_0%,#d1fdff_50%)]">
          <div className=" flex flex-col items-center justify-center p-10">
            <div className="font-black text-6xl p-3 text-center text-bold">
              <h1>All Your Links,</h1>
              <h1>One Perfect Place.</h1>
            </div>
            <div className="text-xl px-64 py-10 font-normal text-center text-gray-700">
              <h2>Simplify your social media with Clustr. It"s the single link for your bio that helps you organize and share all your content, products,
                and profiles. Perfect for growing your audience on Instagram, TikTok, YouTube, and more.</h2>
            </div>
            <a
              href="https://github.com/SairamChinta/clustr"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-200 rounded-xl flex flex-row cursor-pointer"
            >
              <div className="rounded-lg flex flex-row bg-white">
                <div className="flex items-center justify-center px-1">
                  <FaGithubSquare size={36} /></div>
                <div className="text-xs flex flex-col">
                  <div className="text-xs">Live on</div>
                  <div className="text-xs font-semibold">Github | clustr</div>
                </div>
                <div className="flex items-center justify-center px-1">
                  <PiArrowFatUp size={28} /></div>
              </div></a>
          </div>
          <div className="py-5 flex flex-col items-center justify-center">
            <div className="gap-5 border border-yellow-100 rounded-xl bg-yellow-100 p-3 flex flex-col items-center justify-center">
              <div className="border border-gray-300 rounded-xl p-1 bg-white">
                <input className="outline-none w-112 px-4" type="text" placeholder="yourname.clustr.me" />
                <button onClick={handleNavigation}  className="bg-orange-600 text-white border border-gray-300 rounded-xl p-2">Claim your clustr</button>
              </div>
              <div className="w-147 bg-white rounded-2xl shadow p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <FaGithub className="w-6 h-6 text-gray-700" />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">slugy.co/git</span>
                      <FaRegCopy className="w-4 h-4 text-gray-500 cursor-pointer" />
                    </div>
                    <span className="text-sm text-gray-500">github.com/SairamChinta/clustr</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-xl text-sm text-gray-700">
                  <span className="text-blue-500">✨</span>
                  <span>1.2k clicks</span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center py-5">
            <div className="text-gray-600 ">Want to claim your Clustr or edit them?</div>
            <Link href="/signin" className="text-center font-semibold hover:underline">
              Create a free account to get started.
            </Link>
          </div>

        </div>
      </section>
      <section className="min-h-[80vh]">
        <div>
        </div>
      </section>
    </main>
  );
}
