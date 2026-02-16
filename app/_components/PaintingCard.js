"use client";
import Image from "next/image";

function PaintingCard({ painting }) {
  const { id, image } = painting;

  return (
    <div className="flex gap-6 flex-col py-20px">
      <div className="flex-1 relative aspect-[4/3]">
        <Image
          src={image}
          fill
          alt={`painting ${image}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain border-r border-primary-800"
        />
      </div>
    </div>
  );
}

export default PaintingCard;
