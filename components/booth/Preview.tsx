"use client";

import { Button } from "@/components/ui/button";

export default function Preview({
  image,
  onSave,
  onRetake,
}: {
  image: string;
  onSave: () => void;
  onRetake: () => void;
}) {
  const download = () => {
    const a = document.createElement("a");
    a.href = image;
    a.download = "photo.png";
    a.click();
  };

  const copy = async () => {
    const blob = await (await fetch(image)).blob();
    await navigator.clipboard.write([
      new ClipboardItem({ "image/png": blob }),
    ]);
  };

  const share = async () => {
    if (!navigator.share) return;
    const blob = await (await fetch(image)).blob();
    const file = new File([blob], "photo.png", { type: "image/png" });
    await navigator.share({ files: [file] });
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-4">
      <img src={image} className="rounded-xl max-w-md" />

      <div className="flex gap-2">
        <Button onClick={onSave}>Save</Button>
        <Button variant="secondary" onClick={download}>Download</Button>
        <Button variant="secondary" onClick={copy}>Copy</Button>
        <Button variant="secondary" onClick={share}>Share</Button>
        <Button variant="destructive" onClick={onRetake}>Retake</Button>
      </div>
    </div>
  );
}
