export default function Gallery({ images }: { images: string[] }) {
  if (images.length === 0) return null;

  return (
    <div className="mt-8 max-w-md">
      <p className="text-xs text-gray-400 mb-2">
        Session photos disappear when you leave
      </p>
      <div className="grid grid-cols-3 gap-2">
        {images.map((img, i) => (
          <img key={i} src={img} className="rounded-md" />
        ))}
      </div>
    </div>
  );
}
