import React from 'react';

interface GalleryProps {
  items: { src: string, alt: string }[];
}

const Gallery: React.FC<GalleryProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {items.map((item, index) => (
        <img key={index} src={item.src} alt={item.alt} className="w-full h-auto" />
      ))}
    </div>
  );
};

export default Gallery;