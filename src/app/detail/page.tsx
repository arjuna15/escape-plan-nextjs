"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DetailPage() {
  const router = useRouter();
  const [guestCount, setGuestCount] = useState(2);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const images = [
    "/images/ASA/asa1.jpeg",
    "/images/DC/dc_1.jpeg",
    "/images/DIRGO/dirgo_1.jpeg",
    "/images/G.SKY/g_sky_1.jpeg",
    "/images/G.T/g_t_1.jpeg",
  ];

  const reviews = [
    {
      name: "Budi",
      date: "January 2026",
      avatar: "https://source.unsplash.com/random/60x60?man,face,1",
      text: "Tempatnya luar biasa! Pemandangannya indah, fasilitasnya lengkap. Benar-benar bisa 'escape' dari hiruk pikuk kota. Sangat direkomendasikan.",
    },
    {
      name: "Siti",
      date: "December 2025",
      avatar: "https://source.unsplash.com/random/60x60?woman,face,happy,2",
      text: "A magical place. Waking up to the mountain view was surreal. The jacuzzi is a huge plus. Will definitely come back again for a longer stay.",
    },
    {
      name: "Ahmad",
      date: "November 2025",
      avatar: "https://source.unsplash.com/random/60x60?man,face,smile,3",
      text: "Perfect for a weekend getaway. The host was very responsive and accommodating. The place was clean and exactly as pictured.",
    },
    {
      name: "Dewi",
      date: "October 2025",
      avatar: "https://source.unsplash.com/random/60x60?woman,face,4",
      text: "Sangat recommended untuk honeymoon atau anniversary. Private, romantic, dan view nya amazing!",
    },
  ];

  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 2);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const nav = document.getElementById("mainNav");
    const toggle = document.querySelector(".menu-toggle");
    if (nav && toggle) {
      const handler = () => {
        const open = nav.classList.toggle("menu-open");
        document.body.classList.toggle("no-scroll", open);
        document.documentElement.classList.toggle("no-scroll", open);
      };
      toggle.addEventListener("click", handler);
      return () => {
        toggle.removeEventListener("click", handler);
        document.body.classList.remove("no-scroll");
        document.documentElement.classList.remove("no-scroll");
      };
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") prevImage();
        if (e.key === "ArrowRight") nextImage();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const stickyHeader = document.querySelector(".sticky-detail-header");
      if (stickyHeader) {
        if (window.scrollY > 400) {
          stickyHeader.classList.add("visible");
        } else {
          stickyHeader.classList.remove("visible");
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Initialize map when Leaflet is loaded
    const initMap = () => {
      if (typeof window !== "undefined" && (window as any).L) {
        const mapElement = document.getElementById("detail-map");
        if (mapElement && !mapElement.hasChildNodes()) {
          const map = (window as any).L.map("detail-map").setView(
            [-6.6983, 106.8344],
            13
          );
          (window as any).L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
              attribution: '&copy; OpenStreetMap contributors',
            }
          ).addTo(map);
          (window as any).L.marker([-6.6983, 106.8344])
            .addTo(map)
            .bindPopup("The Forest Haven<br>Cisarua, Bogor")
            .openPopup();
        }
      }
    };
    
    // Wait for Leaflet to load
    const checkLeaflet = setInterval(() => {
      if ((window as any).L) {
        clearInterval(checkLeaflet);
        initMap();
      }
    }, 100);

    return () => clearInterval(checkLeaflet);
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "The Forest Haven",
          text: "Check out this amazing stay!",
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <>
      <Script src="/script.js" strategy="afterInteractive" />
      <Script src="/datepicker.js" strategy="afterInteractive" />
      <Script src="https://unpkg.com/leaflet@1.7.1/dist/leaflet.js" />

      <div className="detail-page">
        {/* Sticky Header */}
        <div className="sticky-detail-header">
          <button onClick={() => router.back()} className="back-btn" aria-label="Go back">
            <i className="fas fa-arrow-left"></i>
          </button>
          <div className="header-actions">
            <button onClick={handleShare} className="icon-btn" aria-label="Share">
              <i className="fas fa-share-alt"></i>
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`icon-btn ${isFavorite ? 'active' : ''}`}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <i className={isFavorite ? 'fas fa-heart' : 'far fa-heart'}></i>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav id="mainNav">
          <a href="/" className="logo">
            <img src="/images/logo.png" alt="Escape Plan Logo" width="70px" />
          </a>
          <div className="nav-menu">
            <a href="/explore" className="active">
              Stays
            </a>
            <a href="#">Experiences</a>
            <a href="#" className="nav-host-btn">
              Become a host
            </a>
            <button className="profile-btn" aria-label="User menu">
              <i className="fas fa-user-circle"></i>
            </button>
          </div>
          <button className="menu-toggle" aria-label="Toggle menu">
            <span className="hamburger"></span>
          </button>
          <div className="mobile-nav-menu">
            <div className="mobile-nav-links">
              <a href="/explore">Stays</a>
              <a href="#">Experiences</a>
              <a href="#">Glamping</a>
              <a href="#">Cabins</a>
              <a href="#">Mountain Retreats</a>
              <a href="#">Help Center</a>
              <a href="#">Contact Us</a>
              <a href="#">Become a host</a>
            </div>
            <a href="#" className="btn-primary">
              Sign In
            </a>
          </div>
        </nav>

        {/* Main Content */}
        <main className="detail-page-main">
          <div className="detail-header">
            <h1>The Forest Haven</h1>
            <div className="detail-header-meta">
              <div className="rating-large">
                <i className="fas fa-star"></i> 4.92 (128 reviews)
              </div>
              <div className="separator">·</div>
              <div className="location-tag">
                <i className="fas fa-map-marker-alt"></i> Cisarua, Bogor
              </div>
            </div>
          </div>

          {/* Enhanced Photo Grid */}
          <div className="photo-grid photo-grid-enhanced">
            <div className="photo-main" onClick={() => openLightbox(0)}>
              <img src={images[0]} alt="Main view of The Forest Haven" loading="eager" />
              <div className="photo-overlay">
                <i className="fas fa-search-plus"></i>
              </div>
            </div>
            <div className="photo-sub">
              {images.slice(1).map((img, idx) => (
                <div key={idx} className="photo-sub-item" onClick={() => openLightbox(idx + 1)}>
                  <img src={img} alt={`View ${idx + 2}`} loading="lazy" />
                  <div className="photo-overlay">
                    <i className="fas fa-search-plus"></i>
                  </div>
                </div>
              ))}
            </div>
            <button className="view-all-photos-btn" onClick={() => openLightbox(0)}>
              <i className="fas fa-th"></i> Show all photos
            </button>
          </div>

          {/* Lightbox */}
          {lightboxOpen && (
            <div className="lightbox-overlay" onClick={closeLightbox}>
              <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
                <i className="fas fa-times"></i>
              </button>
              <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }} aria-label="Previous image">
                <i className="fas fa-chevron-left"></i>
              </button>
              <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                <img src={images[currentImageIndex]} alt={`View ${currentImageIndex + 1}`} />
                <div className="lightbox-counter">
                  {currentImageIndex + 1} / {images.length}
                </div>
              </div>
              <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); nextImage(); }} aria-label="Next image">
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          )}

          <div className="content-wrapper">
            {/* Main Details Column */}
            <div className="details">
              <div className="host-info host-info-enhanced">
                <div className="host-text">
                  <h2>Hosted by Hesti</h2>
                  <p>
                    <span className="badge-small">Superhost</span> · 3 years hosting
                  </p>
                </div>
                <img
                  src="https://source.unsplash.com/random/100x100?woman,portrait"
                  alt="Host Hesti"
                  className="host-avatar"
                />
              </div>

              <hr className="section-divider" />

              <div className="description-section">
                <p>
                  Escape to this stunning architectural marvel nestled in the lush forests of
                  Cisarua. The Forest Haven offers a unique blend of luxury and nature, featuring
                  floor-to-ceiling glass walls that bring the outdoors in. Perfect for a romantic
                  getaway or a peaceful solo retreat to reconnect with nature without sacrificing
                  comfort.
                </p>
              </div>

              <hr className="section-divider" />

              <h2>Amenities</h2>
              <div className="amenities-grid amenities-grid-enhanced">
                {[
                  { icon: "wifi", text: "High-speed WiFi" },
                  { icon: "hot-tub", text: "Private Jacuzzi" },
                  { icon: "mountain", text: "Mountain View" },
                  { icon: "coffee", text: "Coffee Machine" },
                  { icon: "tv", text: "Smart TV & Netflix" },
                  { icon: "wind", text: "Air Conditioning" },
                  { icon: "utensils", text: "Fully Equipped Kitchen" },
                  { icon: "parking", text: "Free Parking" },
                ].map((amenity) => (
                  <span key={amenity.text} className="badge">
                    <i className={`fas fa-${amenity.icon}`}></i> {amenity.text}
                  </span>
                ))}
              </div>
            </div>

            {/* Enhanced Sticky Booking Card */}
            <aside className="booking-card booking-card-enhanced">
              <div className="price-display">
                IDR 1.850.000 <small>/night</small>
              </div>
              <div className="rating-inline">
                <i className="fas fa-star"></i> 4.92 · 128 reviews
              </div>

              <div className="booking-form">
                <div className="input-group">
                  <label htmlFor="checkin-detail">Dates</label>
                  <input
                    id="checkin-detail"
                    type="text"
                    placeholder="Select your dates"
                    autoComplete="off"
                    readOnly
                    className="datepicker-input"
                  />
                </div>
                <div className="input-group">
                  <label>Guests</label>
                  <div className="guests-selector">
                    <span>Guests</span>
                    <div className="guest-control">
                      <button
                        className="guest-btn minus"
                        onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                        aria-label="Decrease guests"
                      >
                        -
                      </button>
                      <span className="guest-count">{guestCount}</span>
                      <button
                        className="guest-btn plus"
                        onClick={() => setGuestCount(Math.min(10, guestCount + 1))}
                        aria-label="Increase guests"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="price-calculation">
                <div className="date-row">
                  <span>IDR 1.850.000 x 2 nights</span>
                  <span>IDR 3.700.000</span>
                </div>
                <div className="date-row">
                  <span>Service fee</span>
                  <span>IDR 150.000</span>
                </div>
              </div>

              <div className="total-row">
                <strong>Total</strong>
                <strong>IDR 3.850.000</strong>
              </div>

              <a href="/booking" className="btn-primary btn-block">
                Reserve
              </a>
              <p className="booking-note">You won't be charged yet</p>
            </aside>
          </div>

          <hr className="section-divider" />

          {/* Enhanced Reviews Section */}
          <section className="reviews reviews-enhanced">
            <h2>
              <i className="fas fa-star"></i> 4.92 · {reviews.length} Reviews
            </h2>
            <div className="reviews-grid">
              {displayedReviews.map((review, idx) => (
                <div key={idx} className="review-card review-card-enhanced">
                  <div className="review-header">
                    <img src={review.avatar} alt={review.name} />
                    <div className="review-info">
                      <h3>{review.name}</h3>
                      <p>{review.date}</p>
                    </div>
                  </div>
                  <p className="review-text">{review.text}</p>
                </div>
              ))}
            </div>
            {reviews.length > 2 && (
              <button
                className="show-more-reviews-btn"
                onClick={() => setShowAllReviews(!showAllReviews)}
              >
                {showAllReviews ? "Show less" : `Show all ${reviews.length} reviews`}
              </button>
            )}
          </section>

          <hr className="section-divider" />

          {/* Map Section */}
          <section className="location-map">
            <h2>Where you'll be</h2>
            <p className="location-description">Cisarua, Bogor, Jawa Barat</p>
            <div id="detail-map"></div>
          </section>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-logo">
                <img src="/images/logo-putih.png" alt="Escape Plan Logo" width="200px" />
              </h3>
              <p className="footer-description">
                Experience the perfect blend of luxury and nature. We connect you with the most
                beautiful glamping destinations for your ultimate escape.
              </p>
              <div className="social-links">
                <a href="#" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" aria-label="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" aria-label="TikTok">
                  <i className="fab fa-tiktok"></i>
                </a>
              </div>
            </div>

            <div className="footer-section">
              <h4>Discover</h4>
              <ul className="footer-links">
                <li>
                  <a href="/explore">All Stays</a>
                </li>
                <li>
                  <a href="#">Glamping</a>
                </li>
                <li>
                  <a href="#">Cabins</a>
                </li>
                <li>
                  <a href="#">Treehouses</a>
                </li>
                <li>
                  <a href="#">Beach Houses</a>
                </li>
                <li>
                  <a href="#">Mountain Retreats</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Destinations</h4>
              <ul className="footer-links">
                <li>
                  <a href="#">Bogor</a>
                </li>
                <li>
                  <a href="#">Puncak</a>
                </li>
                <li>
                  <a href="#">Bandung</a>
                </li>
                <li>
                  <a href="#">Yogyakarta</a>
                </li>
                <li>
                  <a href="#">Bali</a>
                </li>
                <li>
                  <a href="#">Lombok</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Support</h4>
              <ul className="footer-links">
                <li>
                  <a href="#">Help Center</a>
                </li>
                <li>
                  <a href="#">Safety Information</a>
                </li>
                <li>
                  <a href="#">Cancellation Options</a>
                </li>
                <li>
                  <a href="#">COVID-19 Response</a>
                </li>
                <li>
                  <a href="#">Contact Us</a>
                </li>
                <li>
                  <a href="#">Partnerships</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="payment-methods">
              <i className="fab fa-cc-visa" title="Visa"></i>
              <i className="fab fa-cc-mastercard" title="Mastercard"></i>
              <i className="fab fa-cc-amex" title="American Express"></i>
              <i className="fab fa-cc-paypal" title="PayPal"></i>
            </div>
            <div className="legal-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
              <a href="#">Sitemap</a>
            </div>
            <div className="copyright">&copy; 2026 Escape Plan. All rights reserved.</div>
          </div>
        </footer>
      </div>
    </>
  );
}
