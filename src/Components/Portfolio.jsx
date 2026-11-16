
import { useState } from "react";
import { X } from "lucide-react";
import "./Portfolio.css";

const videos = [
  { src: "/videos/IMG_2058.MOV", title: "Video 01" },
  { src: "/videos/IMG_1990.MOV", title: "Video 02" },
  { src: "/videos/IMG_1669.MOV", title: "Video 03" },
  { src: "/videos/IMG_9816.MOV", title: "Video 04" },
  { src: "/videos/IMG_8876.MOV", title: "Video 05" },
  { src: "/videos/IMG_9265.MOV", title: "Video 06" },
];

export default function Portfolio() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section className="portfolio-section" id="work">
      <div className="portfolio-heading">
        <p>OUR CREATIVE WORK</p>
        <h2>
          Stories that make
          <span> brands stand out.</span>
        </h2>
      </div>

      <div className="video-marquee">
        <div className="video-track">
          {[0, 1].map((group) => (
            <div className="video-set" key={group}>
              {videos.map((video, index) => (
                <button
                  className={`arch-card card-${index + 1}`}
                  key={`${group}-${video.src}`}
                  onClick={() => setSelectedVideo(video)}
                  aria-label={`Play ${video.title}`}
                >
                  <video
                    src={video.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                  <span className="video-title">
                    {video.title}
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div
          className="video-modal"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            className="modal-close"
            onClick={() => setSelectedVideo(null)}
            aria-label="Close video"
          >
            <X size={28} />
          </button>

          <video
            src={selectedVideo.src}
            controls
            autoPlay
            playsInline
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
