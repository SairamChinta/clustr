import { useState, useRef, useEffect } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoSettingsOutline } from "react-icons/io5";
import { GoShareAndroid } from "react-icons/go";

// Add onSocialLinksClick to the props
interface ThreeDotsDropdownProps {
  onEditBioClick: () => void;
  onSocialLinksClick: () => void;
}

export default function ThreeDotsDropdown({ onEditBioClick, onSocialLinksClick }: ThreeDotsDropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        onClick={() => setOpen((prev) => !prev)}
        className="border border-gray-300 w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer"
      >
        <BsThreeDotsVertical size={18} />
      </div>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-md z-10">
          <button
            onClick={() => {
              onEditBioClick();
              setOpen(false);
            }}
            className=" w-full text-left px-4 py-2 hover:bg-gray-100 flex flex-row items-center gap-2"
          >
            <IoSettingsOutline size={18}/> Edit Bio
          </button>

          {/* This button now calls the prop function */}
          <button
            onClick={() => {
              onSocialLinksClick();
              setOpen(false);
            }}
            className=" w-full text-left px-4 py-2 hover:bg-gray-100 flex flex-row items-center gap-2"
          >
            <GoShareAndroid size={18}/> Social Links
          </button>

          <button
            onClick={() => {
              alert("Delete clicked");
              setOpen(false);
            }}
            className=" w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 flex flex-row items-center gap-2"
          >
            <RiDeleteBin6Line size={18}/> Delete Bio
          </button>
        </div>
      )}
      {/* Modals are no longer rendered here */}
    </div>
  );
}