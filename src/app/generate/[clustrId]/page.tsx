"use client";

import { useState, useEffect } from "react";
import { DragDropContext, Droppable, DropResult } from "@hello-pangea/dnd";
import { v4 as uuidv4 } from 'uuid';
import AddLinkModal from "@/components/AddLinkModal";
import LinkItem from "@/components/LinkItem";
import { RiBrush4Fill } from "react-icons/ri";
import { FaPlus, FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube, FaEnvelope, FaSnapchatGhost } from "react-icons/fa";
import ThreeDotsDropdown from "@/components/ThreeDots";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ThemePanel, { Theme } from "@/components/ThemePanel";
import EditBioModal, { ProfileData } from "@/components/EditBioModal";
import SocialLinksModal, { SocialLinks } from "@/components/SocialLinksModal";

// Define the shape of a Link, exported for use in other components
export interface Link {
  id: string;
  title: string;
  url: string;
  isEnabled: boolean;
}

const defaultTheme: Theme = { name: "Default", style: "bg-black" };

// CHANGE 1: Update the function to accept props with `params`
export default function GeneratePage({ params }: { params: { clustrId: string } }) {
  // CHANGE 2: Extract the clustrId from the URL
  const { clustrId } = params;

  // State for Modals' visibility
  const [isAddLinkModalOpen, setIsAddLinkModalOpen] = useState(false);
  const [isThemePanelOpen, setIsThemePanelOpen] = useState(false);
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);
  const [isSocialsModalOpen, setIsSocialsModalOpen] = useState(false);

  // State for Data
  const [isLoading, setIsLoading] = useState(true);
  const [links, setLinks] = useState<Link[]>([]);
  const [editingLink, setEditingLink] = useState<Link | null>(null);
  const [currentTheme, setCurrentTheme] = useState<Theme>(defaultTheme);
  const [profile, setProfile] = useState<ProfileData>({ name: "Your Name", bio: "Your bio here...", image: null });
  const [socialLinks, setSocialLinks] = useState<SocialLinks>({});

  // Fetch initial data using the dynamic clustrId
  useEffect(() => {
    const fetchPageData = async () => {
      try {
        // CHANGE 3: Use the clustrId in the API call
        const response = await fetch(`/api/page?clustrId=${clustrId}`);
        const result = await response.json();
        if (result.status === 200 && result.data) {
          setProfile(result.data.profile || { name: clustrId, bio: "", image: null });
          setLinks(result.data.links || []);
          setSocialLinks(result.data.socials || {});
          setCurrentTheme(result.data.theme || defaultTheme);
        }
      } catch (error) {
        console.error("Failed to fetch page data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPageData();
  }, [clustrId]); // Add clustrId as a dependency

  // Central function to save all page data to the database
  const savePageData = async (dataToSave: { profile: ProfileData; links: Link[]; socials: SocialLinks; theme: Theme }) => {
    try {
      // CHANGE 4: Use the clustrId in the API call
      await fetch(`/api/page?clustrId=${clustrId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSave),
      });
    } catch (error) {
      console.error("Failed to save page data:", error);
    }
  };

  // --- All handler functions now correctly save data for the specific clustrId ---
  const handleSaveLink = (linkData: Omit<Link, 'id' | 'isEnabled'>, id?: string) => {
    let updatedLinks: Link[];
    if (id) {
      updatedLinks = links.map(l => (l.id === id ? { ...l, ...linkData } : l));
    } else {
      const newLink: Link = { id: uuidv4(), ...linkData, isEnabled: true };
      updatedLinks = [...links, newLink];
    }
    setLinks(updatedLinks);
    savePageData({ profile, links: updatedLinks, socials: socialLinks, theme: currentTheme });
  };

  const handleDeleteLink = (id: string) => {
    const updatedLinks = links.filter(l => l.id !== id);
    setLinks(updatedLinks);
    savePageData({ profile, links: updatedLinks, socials: socialLinks, theme: currentTheme });
  };

  const handleToggleLink = (id: string) => {
    const updatedLinks = links.map(l => (l.id === id ? { ...l, isEnabled: !l.isEnabled } : l));
    setLinks(updatedLinks);
    savePageData({ profile, links: updatedLinks, socials: socialLinks, theme: currentTheme });
  };

  const handleSaveBio = (newData: ProfileData) => {
    setProfile(newData);
    setIsBioModalOpen(false);
    savePageData({ profile: newData, links, socials: socialLinks, theme: currentTheme });
  };

  const handleSaveSocials = (newLinks: SocialLinks) => {
    setSocialLinks(newLinks);
    setIsSocialsModalOpen(false);
    savePageData({ profile, links, socials: newLinks, theme: currentTheme });
  };

  const handleThemeSelect = (theme: Theme) => {
    setCurrentTheme(theme);
    savePageData({ profile, links, socials: socialLinks, theme: theme });
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(links);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setLinks(items);
    savePageData({ profile, links: items, socials: socialLinks, theme: currentTheme });
  };

  const handleOpenEditModal = (link: Link) => {
    setEditingLink(link);
    setIsAddLinkModalOpen(true);
  };

  const handleOpenAddModal = () => {
    setEditingLink(null);
    setIsAddLinkModalOpen(true);
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading editor for {clustrId}...</div>;
  }

  return (
    <div>
      <div className="flex flex-row w-full h-screen">
        <div className="flex flex-col w-[60%] p-8 overflow-y-auto">
          <div className="flex flex-row justify-between w-full items-center mb-8">
            {/* CHANGE 5: Display the clustrId being edited */}
            <h2 className="text-2xl font-bold">Editing: {clustrId}</h2>
            <div className="flex flex-row gap-3 items-center">
              <button onClick={handleOpenAddModal} className="px-3 py-2 bg-black text-white rounded-lg hover:bg-gray-800 flex items-center gap-2">
                <FaPlus /> Add Link
              </button>
              <button onClick={() => setIsThemePanelOpen(true)} className="border border-gray-300 w-9 h-9 flex items-center justify-center rounded-lg text-gray-600">
                <RiBrush4Fill size={20} />
              </button>
              <ThreeDotsDropdown onEditBioClick={() => setIsBioModalOpen(true)} onSocialLinksClick={() => setIsSocialsModalOpen(true)} />
            </div>
          </div>

          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="links">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                  {links.map((link, index) => (
                    <LinkItem
                      key={link.id}
                      link={link}
                      index={index}
                      onDelete={handleDeleteLink}
                      onToggle={handleToggleLink}
                      onEdit={handleOpenEditModal}
                    />
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>

        <div className="w-[40%] border-l p-8 bg-gray-100 flex items-center justify-center">
          <div className="w-80 h-[600px] flex items-center justify-center p-3 border-[1px] rounded-3xl bg-gray-800 relative">
            <div className={`w-full h-full rounded-2xl ${currentTheme.style} p-4 flex flex-col items-center overflow-y-auto`}>
              {profile.image ? <img src={profile.image} alt="Profile" className="w-24 h-24 rounded-full object-cover mt-6 mb-2" /> : <div className="w-24 h-24 bg-gray-500/50 rounded-full mt-6 mb-2 flex items-center justify-center text-4xl text-white/50">{profile.name.slice(0, 2).toUpperCase()}</div>}
              <h3 className="font-bold text-white text-lg">{profile.name}</h3>
              <p className="text-sm text-gray-200 text-center px-2">{profile.bio}</p>
              <div className="w-full flex flex-col items-center gap-3 mt-4">
                {links.filter(l => l.isEnabled).map((link) => (
                  <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="w-full max-w-xs bg-white/80 hover:bg-white text-black text-center font-semibold py-3 rounded-lg">{link.title}</a>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-3 mt-auto pt-1">
                {socialLinks.facebook && (
                  <a href={`${socialLinks}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110">
                    <FaFacebookF size={22} />
                  </a>
                )}

                {/* Instagram: Constructs URL from username */}
                {socialLinks.instagram && (
                  <a href={`${socialLinks.instagram}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110">
                    <FaInstagram size={22} />
                  </a>
                )}

                {/* LinkedIn: Constructs URL from username */}
                {socialLinks.linkedin && (
                  <a href={`${socialLinks.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110">
                    <FaLinkedinIn size={22} />
                  </a>
                )}

                {/* Twitter / X: Constructs URL from username */}
                {socialLinks.twitter && (
                  <a href={`${socialLinks.twitter}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110">
                    <FaTwitter size={22} />
                  </a>
                )}

                {/* YouTube: Assumes channel URL part is provided */}
                {socialLinks.youtube && (
                  <a href={`${socialLinks.youtube}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110">
                    <FaYoutube size={22} />
                  </a>
                )}

                {/* Email: Constructs mailto link */}
                {socialLinks.email && (
                  <a href={`mailto:${socialLinks.email}`} className="text-white/80 hover:text-white transition-transform hover:scale-110">
                    <FaEnvelope size={22} />
                  </a>
                )}

                {/* Snapchat: Constructs URL from username */}
                {socialLinks.snapchat && (
                  <a href={`${socialLinks.snapchat}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110">
                    <FaSnapchatGhost size={22} />
                  </a>
                )}
              </div>
            </div>
            <div className="absolute top-1 left-1/2 -translate-x-1/2"><div className="w-36 h-8 bg-black rounded-full"></div></div>
          </div>
        </div>
      </div>

      {isAddLinkModalOpen && <AddLinkModal isOpen={isAddLinkModalOpen} onClose={() => setIsAddLinkModalOpen(false)} onSave={handleSaveLink} linkToEdit={editingLink} />}
      {isBioModalOpen && <EditBioModal isOpen={isBioModalOpen} onClose={() => setIsBioModalOpen(false)} onSave={handleSaveBio} initialData={profile} />}
      {isSocialsModalOpen && <SocialLinksModal isOpen={isSocialsModalOpen} onClose={() => setIsSocialsModalOpen(false)} onSave={handleSaveSocials} initialData={socialLinks} />}
      {isThemePanelOpen && <ThemePanel isOpen={isThemePanelOpen} onClose={() => setIsThemePanelOpen(false)} selectedTheme={currentTheme} onSelectTheme={handleThemeSelect} />}
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}