import React from 'react';
import { Image } from 'lucide-react';

export function Logo() {
  const [imageError, setImageError] = React.useState(false);

  if (imageError) {
    return (
      <div className="w-48 h-48 flex items-center justify-center bg-gray-100 rounded-lg">
        <Image className="w-16 h-16 text-gray-400" />
      </div>
    );
  }

  return (
    <img
      src="https://res.cloudinary.com/dsafsyo2i/image/upload/v1748846011/ProkoDistract_kt6zni.png"
      alt="ProkoDistract Logo"
      width={192}
      height={192}
      className="object-contain mb-2"
      onError={() => setImageError(true)}
    />
  );
}