import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Youtube } from "lucide-react";

// YouTube videos from Hindustan Silvers Co channel
const youtubeVideos = [
  {
    id: "sample-video-1",
    title: "Sterling Silver Chain Collection - Hindustan Silvers Co",
    embedId: "dQw4w9WgXcQ", // Replace with actual video IDs from your channel
    thumbnail: "/jewelry-images/colorful-rings.webp"
  },
  {
    id: "sample-video-2", 
    title: "Gemstone Rings Showcase - 925 Sterling Silver",
    embedId: "dQw4w9WgXcQ", // Replace with actual video IDs from your channel
    thumbnail: "/jewelry-images/premium-rings-1.jpeg"
  },
  {
    id: "sample-video-3",
    title: "Traditional Jewelry Collection - Handcrafted in Salem", 
    embedId: "dQw4w9WgXcQ", // Replace with actual video IDs from your channel
    thumbnail: "/jewelry-images/premium-rings-2.jpeg"
  }
];

export function JewelryVideoShowcase() {
  const [selectedVideo, setSelectedVideo] = useState(0);

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-poppins font-bold text-primary mb-4">
            See Our Jewelry in Motion
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Watch our authentic YouTube videos showcasing the brilliance and craftsmanship of our 925 sterling silver jewelry
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Video Player */}
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden mb-8">
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeVideos[selectedVideo].embedId}?rel=0&modestbranding=1`}
                title={youtubeVideos[selectedVideo].title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                data-testid={`youtube-video-${selectedVideo}`}
              />
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-poppins font-semibold mb-2">
                {youtubeVideos[selectedVideo].title}
              </h3>
              <p className="text-gray-600 mb-4">
                Authentic jewelry pieces crafted with precision and traditional Indian artistry
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex items-center space-x-2"
                    onClick={() => window.open("https://www.youtube.com/@Hindustan_Silvers_Co_925", "_blank")}
                    data-testid="button-youtube-channel"
                  >
                    <Youtube className="h-4 w-4 text-red-600" />
                    <span>Visit Our Channel</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex items-center space-x-2"
                    onClick={() => window.open("/products", "_self")}
                    data-testid="button-shop-now"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Shop Collection</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Video Thumbnails */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {youtubeVideos.map((video, index) => (
              <div
                key={video.id}
                onClick={() => setSelectedVideo(index)}
                className={`relative cursor-pointer rounded-lg overflow-hidden transition-all duration-300 ${
                  index === selectedVideo 
                    ? 'ring-4 ring-primary shadow-lg transform scale-105' 
                    : 'hover:shadow-md hover:scale-102'
                }`}
                data-testid={`video-thumbnail-${index}`}
              >
                <div className="aspect-video bg-gray-200 relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300";
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-red-600 text-white rounded-full p-3">
                      <Youtube className="h-6 w-6" />
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-medium text-sm truncate">{video.title}</h4>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">
              Subscribe to our YouTube channel for more jewelry showcases and behind-the-scenes content
            </p>
            <Button 
              onClick={() => window.open("https://www.youtube.com/@Hindustan_Silvers_Co_925", "_blank")}
              className="bg-red-600 hover:bg-red-700 text-white"
              data-testid="button-subscribe-youtube"
            >
              <Youtube className="h-5 w-5 mr-2" />
              Subscribe to Our Channel
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}