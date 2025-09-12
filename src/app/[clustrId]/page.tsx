import clientPromise from "../../../lib/mongodb";
import { notFound } from "next/navigation";
import { FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaEnvelope, FaSnapchatGhost, FaFacebookF } from "react-icons/fa";

// Define the expected shapes of your data
interface Theme { name: string; style: string; }
interface Link { id: string; title: string; url: string; isEnabled: boolean; }
interface ProfileData { name: string; bio: string; image?: string | null; }
interface SocialLinks { [key: string]: string | undefined; }

interface PageData {
  profile: ProfileData;
  links: Link[];
  socials: SocialLinks;
  theme: Theme;
}

// Fetches data on the server
async function getPageData(clustrId: string): Promise<PageData | null> {
  try {
    const client = await clientPromise;
    const db = client.db("clustrDB"); // ❗️ Use your actual database name
    const data = await db.collection("pages").findOne({ clustrId: clustrId.toLowerCase() }) as PageData | null;
    return data;
  } catch (error) {
    console.error("Database fetch failed:", error);
    return null;
  }
}

export default async function PublicPage({ params }: { params: { clustrId: string } }) {
  await params; // Await params before using its properties
  const pageData = await getPageData(params.clustrId);

  if (!pageData) {
    return notFound();
  }

  // This fallback logic is crucial. If a user has claimed a name but not saved their profile,
  // it will use default values instead of crashing.
  const { 
    profile = { name: params.clustrId, bio: "Welcome to my page!", image: null }, 
    links = [], 
    socials = {}, 
    theme = { name: "Default", style: "bg-black" } 
  } = pageData;
  
  const enabledLinks = links.filter(link => link.isEnabled);

  return (
    <main className={`w-full min-h-screen p-4 sm:p-8 flex flex-col items-center justify-center transition-colors duration-300 ${theme.style}`}>
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        
        {/* Profile Picture */}
        {profile.image ? (
          <img src={profile.image} alt="Profile" className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover shadow-lg mb-4" />
        ) : (
          <div className="w-28 h-28 sm:w-32 sm:h-32 bg-gray-500/50 rounded-full flex items-center justify-center text-5xl text-white/60 font-bold mb-4">
            {profile.name ? profile.name.slice(0, 2).toUpperCase() : '?'}
          </div>
        )}

        {/* Profile Name and Bio */}
        <h1 className="text-3xl sm:text-4xl font-bold text-white shadow-black/50 [text-shadow:_0_2px_4px_var(--tw-shadow-color)]">{profile.name}</h1>
        <p className="mt-2 text-base sm:text-lg text-white/90 max-w-xl [text-shadow:_0_1px_2px_var(--tw-shadow-color)]">{profile.bio}</p>
        
        {/* Social Media Links - Correctly constructed URLs */}
        <div className="flex flex-wrap justify-center gap-6 mt-6">
          {socials.twitter && <a href={`https://twitter.com/${socials.twitter}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110"><FaTwitter size={24} /></a>}
          {socials.instagram && <a href={`https://instagram.com/${socials.instagram}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110"><FaInstagram size={24} /></a>}
          {socials.facebook && <a href={`https://facebook.com/${socials.facebook}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110"><FaFacebookF size={24} /></a>}
          {socials.linkedin && <a href={`https://linkedin.com/in/${socials.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110"><FaLinkedinIn size={24} /></a>}
          {socials.youtube && <a href={`https://youtube.com/${socials.youtube}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110"><FaYoutube size={24} /></a>}
          {socials.email && <a href={`mailto:${socials.email}`} className="text-white/80 hover:text-white transition-transform hover:scale-110"><FaEnvelope size={24} /></a>}
          {socials.snapchat && <a href={`https://snapchat.com/add/${socials.snapchat}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-transform hover:scale-110"><FaSnapchatGhost size={24} /></a>}
        </div>

        {/* Main Links */}
        <div className="w-full flex flex-col items-center gap-4 mt-8">
          {enabledLinks.map((link) => (
            <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="w-full max-w-lg bg-white/90 hover:bg-white text-black text-center font-bold py-4 px-6 rounded-lg shadow-md transition-transform hover:scale-105">
              {link.title}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}

