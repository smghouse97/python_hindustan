import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";

// Import authentic jewelry videos from Instagram
const videoFiles = [
  "/attached_assets/AQNNQncnz4Ap2-nIJQtZTGbvfQ1rjVSV6-EgE-nZa9NNAcWOlVzzkF5r0x72o5zZgX93WLun6hOHFc-S6q5RbnKT9F2DpHMXortpUkk_1756148063010.mp4",
  "/attached_assets/AQNsffI-OGulkXJDjtoel7RvK05EU_1wqkTmF4MfrL99EyBSqQMvSd7-I52ExTwsbeW0JTz9LGFPlYkeRqkzymJjfPXFG6N1bKFHycg_1756148063011.mp4",
  "/attached_assets/AQODP8OgASbMm7I4jYD0cBCc6o9v4b7fw0CD4sCuZ86zyCe1oCh2_URTnxmHbnh5cCT9QCpyGJCaWhP0zsx605-B2YnalYZRjZ6W5w8_1756148063010.mp4"
];

export function JewelryVideoShowcase() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const video = document.getElementById(`video-${currentVideo}`) as HTMLVideoElement;
    if (video) {
      if (isPlaying) {
        video.pause();
      } else {
        video.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextVideo = () => {
    setCurrentVideo((prev) => (prev + 1) % videoFiles.length);
    setIsPlaying(false);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-poppins font-bold text-primary mb-4">
            See Our Jewelry in Motion
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Authentic videos from our Instagram showcasing the brilliance and craftsmanship of our 925 sterling silver jewelry
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
            <video
              id={`video-${currentVideo}`}
              className="w-full h-96 object-cover"
              style={{
                filter: 'brightness(110%) contrast(110%)',
                imageRendering: 'crisp-edges',
              }}
              loop
              muted
              playsInline
              poster="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMDAgMTUwTDE2MCAyMDBMMjQwIDIwMEwyMDAgMTUwWiIgZmlsbD0iIzY5NzI4MCIvPgo8L3N2Zz4K"
              data-testid={`video-showcase-${currentVideo}`}
            >
              <source src={videoFiles[currentVideo]} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Video Controls Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 opacity-0 hover:opacity-100 transition-opacity duration-300">
              <Button
                onClick={togglePlay}
                size="lg"
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-2 border-white/50"
                data-testid="button-video-play"
              >
                {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
              </Button>
            </div>
            
            {/* Video Navigation */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {videoFiles.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentVideo(index);
                    setIsPlaying(false);
                  }}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentVideo ? 'bg-white' : 'bg-white/50'
                  }`}
                  data-testid={`button-video-nav-${index}`}
                />
              ))}
            </div>
          </div>
          
          <div className="text-center mt-6">
            <p className="text-gray-600 mb-4">
              Experience the sparkle and elegance of authentic Hindustan Silvers jewelry
            </p>
            <Button onClick={nextVideo} variant="outline" data-testid="button-next-video">
              Next Video
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}