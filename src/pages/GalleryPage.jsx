import ShowcaseGrid from "../components/gallery/ShowcaseGrid";

export default function GalleryPage({ onOverlayChange }) {
  return (
    <div className="min-h-screen pt-16 bg-[#F8F8F8]">
      <ShowcaseGrid onOverlayChange={onOverlayChange} />
    </div>
  );
}
