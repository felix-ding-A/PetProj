'use client'

export function HeroBackgroundVideo() {
  return (
    <>
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/hero-banner-poster.webp"
        controls={false}
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      >
        <source src="/api/media/hero?f=webm" type="video/webm" />
        <source src="/api/media/hero?f=mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        className="absolute inset-0 bg-gradient-to-r from-[#1E1B16]/85 via-[#1E1B16]/55 to-[#1E1B16]/25 select-none"
      />
    </>
  )
}

