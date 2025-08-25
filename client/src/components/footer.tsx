import { Link } from "wouter";
import logoImage from "@assets/464042577_1067074037932084_3713556841687018611_n_1756147641191.jpg";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <img 
                  src={logoImage} 
                  alt="925 SLMHIND Logo" 
                  className="h-14 w-14 object-contain filter brightness-110 contrast-110 bg-white rounded-lg p-1 border border-gray-600"
                  style={{
                    imageRendering: 'crisp-edges',
                    transform: 'translateZ(0)',
                  }}
                />
              </div>
              <div>
                <h1 className="font-poppins font-bold text-xl">Hindustan Silvers</h1>
                <p className="text-xs text-gray-400">925 Sterling Silver</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">Indian & imported jewelry • 925 Sterling Silver • Love & luxury</p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/hindustan_silvers_co" 
                className="text-gray-400 hover:text-white transition-colors"
                data-testid="link-instagram"
              >
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
                data-testid="link-facebook"
              >
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a 
                href="https://wa.me/919655223900" 
                className="text-gray-400 hover:text-green-400 transition-colors"
                data-testid="link-whatsapp"
              >
                <i className="fab fa-whatsapp text-xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-poppins font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors" data-testid="link-about">About Us</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors" data-testid="link-products">Products</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors" data-testid="link-categories">Categories</Link></li>
              <li><a href="#reviews" className="hover:text-white transition-colors" data-testid="link-reviews">Reviews</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors" data-testid="link-contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-poppins font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/products/chains" className="hover:text-white transition-colors" data-testid="link-footer-chains">Chains</Link></li>
              <li><Link href="/products/rings" className="hover:text-white transition-colors" data-testid="link-footer-rings">Rings</Link></li>
              <li><Link href="/products/earrings" className="hover:text-white transition-colors" data-testid="link-footer-earrings">Earrings</Link></li>
              <li><Link href="/products/necklaces" className="hover:text-white transition-colors" data-testid="link-footer-necklaces">Necklaces</Link></li>
              <li><Link href="/products/bracelets" className="hover:text-white transition-colors" data-testid="link-footer-bracelets">Bracelets</Link></li>
              <li><Link href="/products/anklets" className="hover:text-white transition-colors" data-testid="link-footer-anklets">Anklets</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-poppins font-semibold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start">
                <i className="fas fa-map-marker-alt mr-3 mt-1 text-gold"></i>
                <span className="text-sm">323, Fort Main Road, Navalar Nedunchezhiyan Salai, Shevapet, Salem, Tamil Nadu 636002</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-phone mr-3 text-gold"></i>
                <a href="tel:+918220882688" className="hover:text-white transition-colors" data-testid="link-phone-1">+91 82208 82688</a>
              </div>
              <div className="flex items-center">
                <i className="fas fa-phone mr-3 text-gold"></i>
                <a href="tel:+919655223900" className="hover:text-white transition-colors" data-testid="link-phone-2">9655223900</a>
              </div>
              <div className="flex items-center">
                <i className="fas fa-phone mr-3 text-gold"></i>
                <a href="tel:04272220925" className="hover:text-white transition-colors" data-testid="link-phone-3">0427 222 0925</a>
              </div>
              <div className="flex items-center">
                <i className="fas fa-clock mr-3 text-gold"></i>
                <span>10 AM - 8 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">&copy; 2024 Hindustan Silvers & Co. All rights reserved. | 925 Sterling Silver Jewelry</p>
        </div>
      </div>
    </footer>
  );
}
