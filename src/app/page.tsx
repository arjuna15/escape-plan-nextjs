"use client";

import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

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

  const locations = [
    ["Bandung", "Kota kreatif & kuliner"],
    ["Bogor", "Kebun raya & pegunungan"],
    ["Puncak", "Villa & udara sejuk"],
    ["Lembang", "Glamping & hutan pinus"],
    ["Ciwidey", "Kawah Putih & strawberry"],
    ["Sukabumi", "Pantai & arung jeram"],
    ["Pangalengan", "Danau & perbukitan"],
    ["Garut", "Pemandian air panas"],
    ["Cianjur", "Gunung Gede area"],
  ];

  const popularCards = [
    {
      img: "/images/ASA/asa1.jpeg",
      title: "Rancabali, Bandung",
      desc: "Lakeside glamping with stunning sunrise views.",
      price: "Rp1.200.000",
      rating: "4.92",
      badge: "NEW",
    },
    {
      img: "/images/DC/dc_1.jpeg",
      title: "Cisarua, Bogor",
      desc: "Lush mountain retreats for a refreshing getaway.",
      price: "Rp950.000",
      rating: "4.88",
    },
    {
      img: "/images/DIRGO/dirgo_1.jpeg",
      title: "Kintamani, Bali",
      desc: "Magical nights with a direct view of Mount Batur.",
      price: "Rp1.500.000",
      rating: "4.95",
      badge: "TOP RATED",
      badgeClass: "popular",
    },
    {
      img: "/images/G.SKY/g_sky_1.jpeg",
      title: "Ciwidey, Bandung",
      desc: "Family-friendly glamping with strawberry fields nearby.",
      price: "Rp1.100.000",
      rating: "4.85",
    },
    {
      img: "/images/G.T/g_t_1.jpeg",
      title: "Puncak, Bogor",
      desc: "A classic mountain escape with modern comforts.",
      price: "Rp850.000",
      rating: "4.80",
    },
    {
      img: "/images/HABYB/habyb1.jpeg",
      title: "Lembang, Bandung",
      desc: "Cool pine forest atmosphere with unique tent designs.",
      price: "Rp1.350.000",
      rating: "4.90",
    },
    {
      img: "/images/NIDA/nida_1.jpeg",
      title: "Rancabali, Bandung",
      desc: "Lakeside glamping with stunning sunrise views.",
      price: "Rp1.200.000",
      rating: "4.92",
    },
    {
      img: "/images/PR/pr_1.jpeg",
      title: "Cisarua, Bogor",
      desc: "Lush mountain retreats for a refreshing getaway.",
      price: "Rp950.000",
      rating: "4.88",
    },
  ];

  const moreCards = [
    {
      img: "/images/VERMILLION/vermillion1.JPG",
      title: "Kintamani, Bali",
      desc: "Magical nights with a direct view of Mount Batur.",
      price: "Rp1.500.000",
      rating: "4.95",
    },
    {
      img: "/images/ASA/asa2.jpeg",
      title: "Ciwidey, Bandung",
      desc: "Family-friendly glamping with strawberry fields nearby.",
      price: "Rp1.100.000",
      rating: "4.85",
    },
    {
      img: "/images/DC/dc_2.jpeg",
      title: "Puncak, Bogor",
      desc: "A classic mountain escape with modern comforts.",
      price: "Rp850.000",
      rating: "4.80",
    },
    {
      img: "/images/DIRGO/dirgo_2.jpeg",
      title: "Lembang, Bandung",
      desc: "Cool pine forest atmosphere with unique tent designs.",
      price: "Rp1.350.000",
      rating: "4.90",
      badge: "NEW",
    },
  ];

  return (
    <>
      <Script src="/script.js" strategy="afterInteractive" />
      <Script src="/datepicker.js" strategy="afterInteractive" />

      <div className="index-page">
        <nav id="mainNav">
          <a href="/" className="logo">
            <img src="/images/logo.png" alt="Escape Plan Logo" width="70px" />
          </a>

          <div className="nav-menu">
            <a href="/" className="active">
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

        <header className="home-header">
          <div className="header-content">
            <h1>Plan your Escape</h1>
            <p>Before Deadline approach you.</p>
          </div>
        </header>

        <main className="main-content">
          <section className="search-section">
            <div className="search-container">
              <div className="search-form">
                <div className="form-group location-group">
                  <label htmlFor="location">Where</label>
                  <input
                    type="text"
                    id="location"
                    placeholder="Search destinations"
                    autoComplete="off"
                  />
                  <div
                    className="location-panel"
                    id="locationDropdown"
                    role="listbox"
                    aria-label="Popular destinations"
                  >
                    <div className="location-panel-header">
                      Popular in Jawa Barat
                    </div>
                    <div className="location-panel-list">
                      {locations.map(([name, sub]) => (
                        <button
                          key={name}
                          className="location-option"
                          data-value={name}
                          role="option"
                        >
                          <span className="loc-icon">
                            <i className="fas fa-map-marker-alt"></i>
                          </span>
                          <span>
                            <div className="loc-name">{name}</div>
                            <div className="loc-sub">{sub}</div>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="form-group form-group-dates single-date">
                  <label htmlFor="daterange">Dates</label>
                  <input
                    type="text"
                    id="daterange"
                    placeholder="Add dates"
                    className="datepicker-input"
                  />
                </div>
                <div className="form-group form-group-guests">
                  <label htmlFor="guests">Who</label>
                  <input type="text" id="guests" placeholder="Add guests" />
                </div>
                <button
                  className="search-button"
                  onClick={() => router.push("/explore")}
                >
                  <i className="fas fa-search"></i>
                  <span>Search</span>
                </button>
              </div>
            </div>
          </section>

          <section className="category-section">
            <div className="category-tabs">
              {[
                ["Glamping", "fa-campground", true],
                ["Cabins", "fa-home"],
                ["Treehouse", "fa-tree"],
                ["Mountain", "fa-mountain"],
                ["Lakeside", "fa-water"],
                ["Beach", "fa-umbrella-beach"],
              ].map(([label, icon, active]) => (
                <div
                  key={label as string}
                  className={`category-tab ${active ? "active" : ""}`}
                >
                  <i className={`fas ${icon}`}></i>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="glamping-catalog">
            <div className="section-header">
              <h2>Popular Right Now</h2>
              <a href="/explore" className="view-all-link">
                View all <i className="fas fa-arrow-right"></i>
              </a>
            </div>
            <div className="grid-container">
              {popularCards.map((card) => (
                <a key={card.title} href="/detail" className="card">
                  <div className="card-img-wrapper">
                    <img src={card.img} alt={card.title} />
                    {card.badge && (
                      <div
                        className={`card-badge ${
                          card.badgeClass ? card.badgeClass : "new"
                        }`}
                      >
                        {card.badge}
                      </div>
                    )}
                    <button
                      className="card-wishlist"
                      aria-label="Add to wishlist"
                    >
                      <i className="far fa-heart"></i>
                    </button>
                  </div>
                  <div className="card-body">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                    <div className="price-row">
                      <div className="price">
                        {card.price} <small>/ night</small>
                      </div>
                      <div className="rating">
                        <i className="fas fa-star"></i> {card.rating}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>

          <section className="stats-section">
            <div className="stats-container">
              {[
                ["500+", "Unique Stays"],
                ["50K+", "Happy Guests"],
                ["100+", "Destinations"],
                ["4.9", "Average Rating"],
              ].map(([num, label]) => (
                <div key={num} className="stat-item">
                  <div className="stat-number">{num}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="features-section">
            <div className="features-header">
              <h2>Why Choose Escape Plan?</h2>
              <p>
                We make finding your perfect nature getaway simple, safe, and
                memorable.
              </p>
            </div>
            <div className="features-grid">
              {[
                [
                  "Verified Properties",
                  "Every property is personally verified by our team to ensure quality and safety standards.",
                  "fa-shield-alt",
                ],
                [
                  "Best Price Guarantee",
                  "Find a lower price? We'll match it and give you an extra 10% off your booking.",
                  "fa-hand-holding-heart",
                ],
                [
                  "24/7 Support",
                  "Our dedicated support team is always here to help you before, during, and after your stay.",
                  "fa-headset",
                ],
              ].map(([title, desc, icon]) => (
                <div key={title as string} className="feature-card">
                  <div className="feature-icon">
                    <i className={`fas ${icon}`}></i>
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="glamping-catalog">
            <div className="section-header">
              <h2>Explore More Stays</h2>
              <a href="/explore" className="view-all-link">
                View all <i className="fas fa-arrow-right"></i>
              </a>
            </div>
            <div className="grid-container">
              {moreCards.map((card) => (
                <a key={card.title} href="/detail" className="card">
                  <div className="card-img-wrapper">
                    <img src={card.img} alt={card.title} />
                    {card.badge && (
                      <div className="card-badge new">{card.badge}</div>
                    )}
                    <button
                      className="card-wishlist"
                      aria-label="Add to wishlist"
                    >
                      <i className="far fa-heart"></i>
                    </button>
                  </div>
                  <div className="card-body">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                    <div className="price-row">
                      <div className="price">
                        {card.price} <small>/ night</small>
                      </div>
                      <div className="rating">
                        <i className="fas fa-star"></i> {card.rating}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-logo">
                <img
                  src="/images/logo-putih.png"
                  alt="Escape Plan Logo"
                  width="200px"
                />
              </h3>
              <p className="footer-description">
                Experience the perfect blend of luxury and nature. We connect
                you with the most beautiful glamping destinations for your
                ultimate escape.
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
                {["Bogor", "Puncak", "Bandung", "Yogyakarta", "Bali", "Lombok"].map(
                  (d) => (
                    <li key={d}>
                      <a href="#">{d}</a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="footer-section">
              <h4>Support</h4>
              <ul className="footer-links">
                {[
                  "Help Center",
                  "Safety Information",
                  "Cancellation Options",
                  "COVID-19 Response",
                  "Contact Us",
                  "Partnerships",
                ].map((s) => (
                  <li key={s}>
                    <a href="#">{s}</a>
                  </li>
                ))}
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
            <div className="copyright">
              &copy; 2026 Escape Plan. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
