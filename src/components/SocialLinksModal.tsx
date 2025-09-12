"use client";

import { useState, useEffect } from "react";
// Import icons for a cleaner look
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
  FaEnvelope,
  FaSnapchatGhost,
} from "react-icons/fa";

// Define and export the shape of the social links data
// This allows the parent component (page.tsx) to use the same type
export interface SocialLinks {
  [key: string]: string | undefined; // Allows dynamic access like links[social.key]
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  twitter?: string;
  youtube?: string;
  email?: string;
  snapchat?: string;
}

// Update the props to include onSave and initialData
interface SocialLinksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SocialLinks) => void;
  initialData: SocialLinks;
}

export default function SocialLinksModal({ isOpen, onClose, onSave, initialData }: SocialLinksModalProps) {
  // State to manage all input fields, initialized with data from the parent
  const [links, setLinks] = useState<SocialLinks>(initialData);

  // This ensures the modal's internal state updates if the initialData prop changes
  useEffect(() => {
    setLinks(initialData);
  }, [initialData]);

  if (!isOpen) return null;

  // Update the socials array with unique keys and imported icons
  const socials = [
    { key: "facebook", name: "Facebook", placeholder: "Facebook profile URL", icon: <FaFacebookF /> },
    { key: "instagram", name: "Instagram", placeholder: "Instagram profile URL", icon: <FaInstagram /> },
    { key: "linkedin", name: "LinkedIn", placeholder: "LinkedIn profile URL", icon: <FaLinkedinIn /> },
    { key: "twitter", name: "Twitter", placeholder: "Twitter profile URL", icon: <FaTwitter /> },
    { key: "youtube", name: "YouTube", placeholder: "YouTube channel URL", icon: <FaYoutube /> },
    { key: "email", name: "Email", placeholder: "example@email.com", icon: <FaEnvelope /> },
    { key: "snapchat", name: "Snapchat", placeholder: "Snapchat username", icon: <FaSnapchatGhost /> },
  ];

  // A single handler to update the state for any input field
  const handleInputChange = (socialKey: string, value: string) => {
    setLinks(prevLinks => ({
      ...prevLinks,
      [socialKey]: value,
    }));
  };

  // This function calls the onSave prop, sending the data back to the parent page
  const handleSaveClick = () => {
    onSave(links);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-xl p-6 w-[450px] shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Social Media Links</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black">✕</button>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Add your social media profiles to your gallery
        </p>
        <div className="flex flex-col gap-4">
          {socials.map((social) => (
            <div key={social.key} className="relative flex items-center">
              <div className="absolute left-3.5 text-gray-400">
                {social.icon}
              </div>
              <input
                type="text"
                placeholder={social.placeholder}
                value={links[social.key] || ""}
                onChange={(e) => handleInputChange(social.key, e.target.value)}
                className="w-full border rounded-md p-2 pl-10 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
          <button onClick={handleSaveClick} className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900">Save</button>
        </div>
      </div>
    </div>
  );
}