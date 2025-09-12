"use client";

import { useState, useEffect } from "react";
import { Link } from "@/app/generate/[clustrId]/page";

interface AddLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (linkData: Omit<Link, 'id' | 'isEnabled'>, id?: string) => void;
  linkToEdit?: Link | null;
}

export default function AddLinkModal({ isOpen, onClose, onSave, linkToEdit }: AddLinkModalProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen && linkToEdit) {
      setTitle(linkToEdit.title);
      setUrl(linkToEdit.url);
    } else {
      setTitle("");
      setUrl("");
    }
  }, [linkToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!title.trim() || !url.trim()) {
      setError("Both title and URL are required.");
      return;
    }
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      setError("URL must start with http:// or https://");
      return;
    }
    
    setError("");
    onSave({ title, url }, linkToEdit?.id);
    onClose();
  };

  const handleClose = () => {
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-xl p-6 w-[450px] shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{linkToEdit ? "Edit Link" : "Add Link"}</h2>
          <button onClick={handleClose} className="text-gray-500 hover:text-black">✕</button>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded-md p-2" placeholder="My Portfolio"/>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">URL</label>
          <input value={url} onChange={(e) => setUrl(e.target.value)} className="w-full border rounded-md p-2" placeholder="https://example.com"/>
        </div>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <div className="flex justify-end gap-3">
          <button onClick={handleClose} className="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900">Save</button>
        </div>
      </div>
    </div>
  );
}