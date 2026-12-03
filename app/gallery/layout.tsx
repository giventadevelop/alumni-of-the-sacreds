export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // The page renders the shared PageBanner as its title.
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow">
        {children}
      </div>
    </div>
  )
}
