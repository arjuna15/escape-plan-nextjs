"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

export default function ExplorePage() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (title: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(title)) {
        newFavorites.delete(title);
      } else {
        newFavorites.add(title);
      }
      return newFavorites;
    });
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
  return (
    <>
      <Script src="/script.js" strategy="afterInteractive" />
      <Script src="/datepicker.js" strategy="afterInteractive" />
      <Script src="/explore.js" strategy="afterInteractive" />
      <Script src="/map.js" strategy="afterInteractive" />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/noUiSlider/15.5.1/nouislider.min.js" />
      <Script src="https://unpkg.com/leaflet@1.7.1/dist/leaflet.js" />

      <div className="index-page">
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

      <section className="search-section explore-search-section">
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
                <div className="location-panel-header">Popular in Jawa Barat</div>
                <div className="location-panel-list">
                  {[
                    ["Bandung", "Kota kreatif & kuliner"],
                    ["Bogor", "Kebun raya & pegunungan"],
                    ["Puncak", "Villa & udara sejuk"],
                    ["Lembang", "Glamping & hutan pinus"],
                    ["Ciwidey", "Kawah Putih & strawberry"],
                    ["Sukabumi", "Pantai & arung jeram"],
                    ["Pangalengan", "Danau & perbukitan"],
                    ["Garut", "Pemandian air panas"],
                    ["Cianjur", "Gunung Gede area"],
                  ].map(([name, sub]) => (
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
            <button className="search-button">
              <i className="fas fa-search"></i>
              <span>Search</span>
            </button>
          </div>
        </div>
      </section>

      <div className="explore-container">
        <main className="results">
          <div className="results-header">
            <button className="filters-toggle-btn">
              <i className="fas fa-filter"></i> Filters
            </button>
            <p className="results-count">
              Showing <strong>12</strong> stays in <strong>Bogor</strong>
            </p>
            <div className="header-controls">
              <div className="sort-options">
                <label htmlFor="sort">Sort by:</label>
                <select name="sort" id="sort">
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
              <button id="show-map-btn" className="btn-secondary">
                <i className="fas fa-map"></i> Show Map
              </button>
            </div>
          </div>

          {[
            {
              img: "/images/NIDA/nida_1.jpeg",
              title: "The Forest Haven",
              loc: "Cisarua, Bogor",
              price: "IDR 1.850.000",
              rating: "4.92",
            },
            {
              img: "/images/PR/pr_1.jpeg",
              title: "Lakeside Serenity",
              loc: "Rancabali, Bandung",
              price: "IDR 2.100.000",
              rating: "4.95",
            },
            {
              img: "/images/VERMILLION/vermillion1.JPG",
              title: "Riverstone Cabin",
              loc: "Pancawati, Bogor",
              price: "IDR 1.500.000",
              rating: "4.88",
            },
            {
              img: "/images/ASA/asa2.jpeg",
              title: "Hilltop Dreams",
              loc: "Kintamani, Bali",
              price: "IDR 3.200.000",
              rating: "4.98",
            },
            {
              img: "/images/DC/dc_2.jpeg",
              title: "Jungle Oasis",
              loc: "Sukabumi, Jawa Barat",
              price: "IDR 1.350.000",
              rating: "4.85",
            },
            {
              img: "/images/DIRGO/dirgo_2.jpeg",
              title: "Pine Peak Camp",
              loc: "Lembang, Bandung",
              price: "IDR 1.650.000",
              rating: "4.90",
            },
            {
              img: "/images/NIDA/nida_2.jpeg",
              title: "Forest Haven Retreat",
              loc: "Puncak, Bogor",
              price: "IDR 1.900.000",
              rating: "4.90",
            },
            {
              img: "/images/PR/pr_2.jpeg",
              title: "Sunrise Lake Glamp",
              loc: "Ciwidey, Bandung",
              price: "IDR 2.200.000",
              rating: "4.96",
            },
            {
              img: "/images/VERMILLION/vermillion2.jpeg",
              title: "Mountain River Cabin",
              loc: "Sentul, Bogor",
              price: "IDR 1.600.000",
              rating: "4.89",
            },
            {
              img: "/images/ASA/asa3.jpeg",
              title: "Bali Mountain Escape",
              loc: "Ubud, Bali",
              price: "IDR 3.500.000",
              rating: "4.99",
            },
            {
              img: "/images/DC/dc_3.jpeg",
              title: "Green Valley Glamp",
              loc: "Garut, Jawa Barat",
              price: "IDR 1.400.000",
              rating: "4.86",
            },
            {
              img: "/images/DIRGO/dirgo_3.jpeg",
              title: "Pine Forest Dome",
              loc: "Bandung, Jawa Barat",
              price: "IDR 1.700.000",
              rating: "4.91",
            },
          ].map((c, idx) => (
            <div
              key={c.title}
              className="card card-enhanced"
              style={{ animationDelay: `${idx * 0.05}s` }}
              role="article"
              aria-label={`${c.title} in ${c.loc}`}
            >
              <div className="card-img-wrapper" onClick={() => (window.location.href = "/detail")}>
                <img src={c.img} alt={c.title} loading="lazy" />
                <button
                  className={`favorite-btn ${favorites.has(c.title) ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(c.title);
                  }}
                  aria-label={favorites.has(c.title) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <i className={favorites.has(c.title) ? 'fas fa-heart' : 'far fa-heart'}></i>
                </button>
              </div>
              <div className="card-body" onClick={() => (window.location.href = "/detail")}>
                <h3>{c.title}</h3>
                <p className="card-location">
                  <i className="fas fa-map-marker-alt"></i> {c.loc}
                </p>
                <div className="price-row">
                  <span className="price">
                    {c.price}
                    <small>/night</small>
                  </span>
                  <div className="rating">
                    <i className="fas fa-star"></i> {c.rating}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>

      <div id="mobile-filter-overlay" className="mobile-filter-overlay">
        <div className="filter-header">
          <h2>Filters</h2>
          <button id="close-filter-btn" className="close-filter-btn">
            &times;
          </button>
        </div>
        <aside className="filters">
          <div className="filter-group">
            <h3>
              <i className="fas fa-dollar-sign"></i> Price Range
            </h3>
            <div id="price-slider"></div>
            <div className="slider-values">
              <span id="price-lower"></span> - <span id="price-upper"></span>
            </div>
          </div>
          <div className="filter-group">
            <h3>
              <i className="fas fa-leaf"></i> Experience
            </h3>
            {["Glamping", "Riverside", "Mountain View", "Pet Friendly"].map(
              (exp, idx) => (
                <label key={exp} className="checkbox-item">
                  <input
                    type="checkbox"
                    name="experience"
                    defaultChecked={idx === 0}
                  />
                  <span>{exp}</span>
                </label>
              )
            )}
          </div>
          <div className="filter-group">
            <h3>
              <i className="fas fa-star"></i> Rating
            </h3>
            <label className="radio-item">
              <input type="radio" name="rating" />
              <span>
                <i className="fas fa-star"></i> 4.5+
              </span>
            </label>
            <label className="radio-item">
              <input type="radio" name="rating" />
              <span>
                <i className="fas fa-star"></i> 4.0+
              </span>
            </label>
            <label className="radio-item">
              <input type="radio" name="rating" defaultChecked />
              <span>Any</span>
            </label>
          </div>
        </aside>
        <button className="btn-primary apply-filters">Apply Filters</button>
      </div>

      <div className="map-overlay" id="map-overlay">
        <div id="map"></div>
        <button id="close-map-btn" className="close-map-btn">
          &times;
        </button>
      </div>
      </div>
    </>
  );
}
