"use client";

import { useState, useEffect, useRef } from "react";

// The shape of the data this modal saves
export interface ProfileData {
  name: string;
  bio: string;
  image?: string | null; // Image will be a data URL string
}

interface EditBioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ProfileData) => void;
  initialData: ProfileData;
}

export default function EditBioModal({ isOpen, onClose, onSave, initialData }: EditBioModalProps) {
  const [name, setName] = useState(initialData.name);
  const [bio, setBio] = useState(initialData.bio);
  const [imagePreview, setImagePreview] = useState<string | null>(initialData.image || null);
  
  // Ref for the hidden file input
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setName(initialData.name);
    setBio(initialData.bio);
    setImagePreview(initialData.image || null);
  }, [initialData]);

  if (!isOpen) return null;

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveClick = () => {
    onSave({ name, bio, image: imagePreview });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-xl p-6 w-[400px] shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Profile Settings</h2>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>

        <div className="flex items-center gap-4 mb-4">
          {imagePreview ? (
            <img src={imagePreview} alt="Preview" className="w-16 h-16 rounded-full object-cover" />
          ) : (
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
              {name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            className="hidden" 
            accept="image/*"
          />
          <button onClick={() => fileInputRef.current?.click()} className="px-3 py-1 border rounded-md">Upload</button>
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded-md p-2" />
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium">Bio</label>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="w-full border rounded-md p-2" />
        </div>

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border rounded-md">Cancel</button>
          <button onClick={handleSaveClick} className="px-4 py-2 bg-gray-700 text-white rounded-md">Save</button>
        </div>
      </div>
    </div>
  );
}