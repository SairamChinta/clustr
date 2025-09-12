interface ProfileData {
  name: string;
  bio: string;
  image?: string | null;
}

interface ProfilePreviewProps {
  data: ProfileData;
}

export default function ProfilePreview({ data }: ProfilePreviewProps) {
  // Function to get initials from the name
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 border rounded-xl shadow-md">
      <div className="flex flex-col items-center text-center">
        {/* Profile Picture */}
        <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center mb-4 text-3xl font-bold text-gray-600">
          {/* We'll show initials if there's no image */}
          {data.image ? <img src={data.image} alt="Profile" className="w-full h-full rounded-full object-cover" /> : getInitials(data.name)}
        </div>
        
        {/* Name */}
        <h2 className="text-2xl font-bold text-gray-800">{data.name}</h2>
        
        {/* Bio */}
        <p className="mt-2 text-gray-600">{data.bio}</p>
      </div>
    </div>
  );
}