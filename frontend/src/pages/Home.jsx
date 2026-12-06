
import { useState } from 'react';
import {
  Search,
  MapPin,
  CalendarDays,
  ArrowUpRight,
  Compass,
  ShieldCheck,
  TicketCheck,
  Sparkles,
  Music,
  Monitor,
  Briefcase,
  Trophy,
  GraduationCap,
  Palette,
  Clock
} from 'lucide-react';

import './Home.css';

const featuredEvents = [
  {
    id: 1,
    title: 'Summer Music Festival',
    category: 'Music & Entertainment',
    date: 'Coming Soon',
    location: 'Colombo, Sri Lanka',
    image:
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900',
    color: 'music'
  },
  {
    id: 2,
    title: 'Tech Innovation Summit',
    category: 'Technology',
    date: 'Coming Soon',
    location: 'Colombo, Sri Lanka',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900',
    color: 'technology'
  },
  {
    id: 3,
    title: 'Business Leaders Meetup',
    category: 'Business & Networking',
    date: 'Coming Soon',
    location: 'Colombo, Sri Lanka',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
    color: 'business'
  }
];

const upcomingEvents = [
  {
    id: 1,
    title: 'Colombo Music Festival',
    category: 'Music & Entertainment',
    date: '18 Dec 2026',
    time: '06:00 PM',
    location: 'Colombo, Sri Lanka',
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900',
    color: 'music'
  },
  {
    id: 2,
    title: 'Future Tech Conference',
    category: 'Technology',
    date: '22 Dec 2026',
    time: '09:00 AM',
    location: 'Colombo, Sri Lanka',
    image:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900',
    color: 'technology'
  },
  {
    id: 3,
    title: 'Business Networking Night',
    category: 'Business',
    date: '28 Dec 2026',
    time: '05:30 PM',
    location: 'Colombo, Sri Lanka',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
    color: 'business'
  }
];

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();

    console.log({
      searchTerm,
      location,
      category
    });
  };

  return (
    <main className="home">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-container">

          <div className="hero-content">
            <span className="hero-tag">
              ✨ Discover Amazing Experiences
            </span>

            <h1>
              Discover Events.
              <br />
              <span>Create Memories.</span>
            </h1>

            <p>
              Explore exciting events around you.
              Find your next experience, connect with people,
              and make unforgettable memories.
            </p>

            <div className="hero-actions">
              <button className="hero-btn">
                Explore Events →
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <h3>500+</h3>
                <span>Events</span>
              </div>

              <div>
                <h3>10K+</h3>
                <span>Attendees</span>
              </div>

              <div>
                <h3>50+</h3>
                <span>Organizers</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="event-preview">
              <div className="event-preview-image">
                <span className="event-badge">
                  FEATURED EVENT
                </span>
              </div>

              <div className="event-preview-details">
                <span>🎵 MUSIC & ENTERTAINMENT</span>
                <h2>Unforgettable Night</h2>
                <p>📍 Colombo, Sri Lanka</p>
                <p>📅 Coming Soon</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* EVENT SEARCH SECTION */}
      <section className="event-search-section">
        <div className="container">

          <div className="search-heading">
            <span>FIND YOUR EXPERIENCE</span>
            <h2>Find Your Next Event</h2>
            <p>
              Search and discover events that match your interests.
            </p>
          </div>

          <form
            className="event-search-form"
            onSubmit={handleSearch}
          >

            <div className="search-field">
              <Search size={21} />
              <div>
                <label>Event Name</label>
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="search-field">
              <MapPin size={21} />
              <div>
                <label>Location</label>
                <input
                  type="text"
                  placeholder="Enter location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>

            <div className="search-field">
              <CalendarDays size={21} />
              <div>
                <label>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  <option value="Music">Music</option>
                  <option value="Technology">Technology</option>
                  <option value="Business">Business</option>
                  <option value="Sports">Sports</option>
                  <option value="Education">Education</option>
                </select>
              </div>
            </div>

            <button type="submit" className="search-submit-btn">
              <Search size={18} />
              Search
            </button>

          </form>
        </div>
      </section>

      {/* FEATURED EVENTS SECTION */}
      <section className="featured-events-section">
        <div className="container">

          <div className="featured-header">
            <div>
              <span className="section-tag">
                HANDPICKED FOR YOU
              </span>

              <h2>Featured Events</h2>

              <p>
                Explore exciting experiences and discover
                something amazing.
              </p>
            </div>

            <button className="view-all-btn">
              View All Events
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="featured-events-grid">

            {featuredEvents.map((event) => (
              <article
                className="featured-event-card"
                key={event.id}
              >
                <div className="featured-event-image">
                  <img
                    src={event.image}
                    alt={event.title}
                  />

                  <span className="featured-category">
                    {event.category}
                  </span>
                </div>

                <div className="featured-event-details">

                  <h3>{event.title}</h3>

                  <div className="featured-event-info">
                    <p>
                      <CalendarDays size={16} />
                      {event.date}
                    </p>

                    <p>
                      <MapPin size={16} />
                      {event.location}
                    </p>
                  </div>

                  <div className="featured-card-footer">
                    <span>Discover Event</span>
                    <ArrowUpRight size={19} />
                  </div>

                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS SECTION */}
      <section className="upcoming-events-section">
        <div className="container">

          <div className="upcoming-header">
            <div>
              <span className="section-tag">
                DON'T MISS OUT
              </span>

              <h2>Upcoming Events</h2>

              <p>
                Mark your calendar and get ready for
                unforgettable experiences.
              </p>
            </div>

            <button className="upcoming-view-all-btn">
              Explore All Events
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="upcoming-events-grid">

            {upcomingEvents.map((event) => (
              <article
                className="upcoming-event-card"
                key={event.id}
              >

                <div className="upcoming-event-image">
                  <img
                    src={event.image}
                    alt={event.title}
                  />

                  <span className="upcoming-event-category">
                    {event.category}
                  </span>

                  <span className="upcoming-event-status">
                    Upcoming
                  </span>
                </div>

                <div className="upcoming-event-content">

                  <h3>{event.title}</h3>

                  <div className="upcoming-event-info">

                    <p>
                      <CalendarDays size={17} />
                      <span>{event.date}</span>
                    </p>

                    <p>
                      <Clock size={17} />
                      <span>{event.time}</span>
                    </p>

                    <p>
                      <MapPin size={17} />
                      <span>{event.location}</span>
                    </p>

                  </div>

                  <div className="upcoming-event-footer">
                    <span>Discover Event</span>
                    <ArrowUpRight size={19} />
                  </div>

                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* EXPLORE EVENT CATEGORIES SECTION */}
      <section className="event-categories-section">
        <div className="container">

          <div className="categories-heading">
            <span className="section-tag">
              DISCOVER YOUR INTERESTS
            </span>

            <h2>Explore Event Categories</h2>

            <p>
              From live music to technology, discover experiences
              that match your passion.
            </p>
          </div>

          <div className="categories-grid">

            <div className="category-card">
              <div className="category-icon music-icon">
                <Music size={30} />
              </div>
              <h3>Music & Concerts</h3>
              <p>Live performances, concerts and festivals</p>
              <span className="category-explore">
                Explore Category <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="category-card">
              <div className="category-icon technology-icon">
                <Monitor size={30} />
              </div>
              <h3>Technology</h3>
              <p>Tech conferences, innovation and workshops</p>
              <span className="category-explore">
                Explore Category <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="category-card">
              <div className="category-icon business-icon">
                <Briefcase size={30} />
              </div>
              <h3>Business</h3>
              <p>Networking, business summits and conferences</p>
              <span className="category-explore">
                Explore Category <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="category-card">
              <div className="category-icon sports-icon">
                <Trophy size={30} />
              </div>
              <h3>Sports</h3>
              <p>Sports events, tournaments and competitions</p>
              <span className="category-explore">
                Explore Category <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="category-card">
              <div className="category-icon education-icon">
                <GraduationCap size={30} />
              </div>
              <h3>Education</h3>
              <p>Learning sessions, seminars and workshops</p>
              <span className="category-explore">
                Explore Category <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="category-card">
              <div className="category-icon arts-icon">
                <Palette size={30} />
              </div>
              <h3>Art & Culture</h3>
              <p>Creative exhibitions and cultural experiences</p>
              <span className="category-explore">
                Explore Category <ArrowUpRight size={17} />
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE EVENTIFY SECTION */}
      <section className="why-eventify-section">
        <div className="container">

          <div className="why-heading">
            <span className="section-tag">
              THE EVENTIFY ADVANTAGE
            </span>

            <h2>Why Choose Eventify?</h2>

            <p>
              Everything you need to discover, book,
              and experience amazing events.
            </p>
          </div>

          <div className="why-features-grid">

            <div className="why-feature-card">
              <div className="why-feature-icon">
                <Compass size={30} strokeWidth={1.8} />
              </div>

              <h3>Easy Event Discovery</h3>
              <p>
                Discover exciting events based on your
                interests, location, and preferences.
              </p>
            </div>

            <div className="why-feature-card">
              <div className="why-feature-icon">
                <ShieldCheck size={30} strokeWidth={1.8} />
              </div>

              <h3>Secure Booking</h3>
              <p>
                Enjoy a simple and reliable event
                booking experience.
              </p>
            </div>

            <div className="why-feature-card">
              <div className="why-feature-icon">
                <TicketCheck size={30} strokeWidth={1.8} />
              </div>

              <h3>QR Code Tickets</h3>
              <p>
                Get convenient digital tickets and
                enjoy a smoother event entry.
              </p>
            </div>

            <div className="why-feature-card">
              <div className="why-feature-icon">
                <Sparkles size={30} strokeWidth={1.8} />
              </div>

              <h3>Amazing Experiences</h3>
              <p>
                Connect with people and create
                unforgettable memories.
              </p>
            </div>

          </div>
        </div>
      </section>

    
      {/* CREATE YOUR OWN EVENT CTA SECTION */}
      <section className="cta-section">
        <div className="container">

          <div className="cta-content">

            <div className="cta-icon">
              <Sparkles size={32} />
            </div>

            <span className="cta-tag">
              YOUR EVENT. YOUR MOMENT.
            </span>

            <h2>
              Have an Event in Mind?
              <br />
              <span>Let's Make It Happen.</span>
            </h2>

            <p>
              Bring your ideas to life with Eventify.
              Create your event, connect with your audience,
              and make unforgettable memories together.
            </p>

            <div className="cta-actions">
              <button className="cta-primary-btn">
                Create Your Event
                <ArrowUpRight size={19} />
              </button>

              <button className="cta-secondary-btn">
                Explore Events
              </button>
            </div>

            <div className="cta-bottom-text">
              <ShieldCheck size={17} />
              <span>Simple, Secure & Easy Event Management</span>
            </div>

          </div>

          <div className="cta-decoration cta-decoration-one"></div>
          <div className="cta-decoration cta-decoration-two"></div>

        </div>
      </section>

    </main>
  );
}

export default Home;
