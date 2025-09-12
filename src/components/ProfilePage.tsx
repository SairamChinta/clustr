"use client";

import { useState } from "react";
import EditBioModal from "./EditBioModal";
import ProfilePreview from "./ProfilePreview";

// Define the shape of our profile data for TypeScript
interface ProfileData {
  name: string;
  bio: string;
  image?: string | null; // The image will be a URL string
}

export default function ProfilePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State to hold the profile data that will be displayed in the preview
  const [profile, setProfile] = useState<ProfileData>({
    name: "Your Name",
    bio: "This is a sample bio. Click the button to edit your profile.",
    image: null,
  });

  // This function will be passed to the modal.
  // It updates the state and closes the modal.
  const handleSave = (newData: { name: string; bio: string }) => {
    setProfile(prevProfile => ({ ...prevProfile, ...newData }));
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 w-full">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Your Profile</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Edit Profile
        </button>
      </div>

      {/* The Preview Component */}
      <ProfilePreview data={profile} />

      {/* The Modal Component */}
      <EditBioModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={profile}
      />
    </div>
  );
}