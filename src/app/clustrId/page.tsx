"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // Import the router
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ClustrPage() {
  const router = useRouter(); // Initialize the router
  const [handle, setHandle] = useState("");
  const [isFixed, setIsFixed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "available" | "taken">("idle");

  const claimHandle = async () => {
    // Basic validation on the frontend
    if (!/^[a-z0-9-]+$/.test(handle)) {
      toast.error("Invalid format. Use only lowercase letters, numbers, and hyphens.");
      return;
    }

    setIsLoading(true);
    setStatus("idle");

    try {
      const response = await fetch('/api/check-handle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ handle }),
      });

      if (response.status === 409) { // 409 Conflict means it's taken
        setStatus("taken");
        toast.error("This handle is already taken!");
      } else if (response.ok) { // 200 OK means it's available
        setStatus("available");
        setIsFixed(true);
        toast.success("Handle successfully claimed!");
      } else {
        // Handle other errors from the API
        const data = await response.json();
        toast.error(data.message || "Something went wrong.");
      }
    } catch (err) {
      toast.error("Could not connect to the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-stone-50 to-gray-200 flex justify-center items-center p-4">
      <div className="border border-orange-100 shadow-md bg-white p-8 sm:p-12 rounded-2xl w-full max-w-2xl">
        <div
          className={`border-2 w-full rounded-xl flex justify-between items-center p-1 transition-colors
          ${status === "available" ? "border-green-500 bg-green-50" : ""}
          ${status === "taken" ? "border-red-500 bg-red-50" : "border-orange-200 bg-white"}`}
        >
          <input
            className="outline-none px-4 flex-1 bg-transparent text-lg"
            value={handle}
            onChange={(e) => !isFixed && setHandle(e.target.value.toLowerCase())}
            type="text"
            placeholder="your-unique-name"
            readOnly={isFixed}
          />
          <button
            onClick={claimHandle}
            disabled={isFixed || !handle || isLoading}
            className={`rounded-xl px-4 py-2 text-white font-semibold transition w-48
            ${isFixed ? "bg-green-500 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300"}`}
          >
            {isLoading ? "Checking..." : isFixed ? "Claimed!" : "Claim Handle"}
          </button>
        </div>
        <p className="text-gray-500 mt-3 text-sm">This will be your unique URL: clustr.me/{handle || "..."}</p>
        
        {/* "Continue" button appears after a successful claim */}
        {isFixed && (
            <div className="mt-6 text-center">
                <button 
                    onClick={() => router.push(`/generate/${handle}`)}
                    className="bg-gray-800 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-900 transition-transform hover:scale-105"
                >
                    Continue to Your Page →
                </button>
            </div>
        )}
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}