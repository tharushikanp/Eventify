
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  CalendarDays,
  MapPin,
  Clock,
  ArrowUpRight,
  SlidersHorizontal,
  Sparkles,
  CalendarCheck,
  Music,
  Monitor,
  Briefcase,
  Trophy,
  GraduationCap,
  Palette,
  Users,
  X,
} from 'lucide-react';

import { getAllEvents } from '../services/eventService';
import './Events.css';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/api\/?$/, '');

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85';

const getImageUrl = (image) => {
  if (!image) return FALLBACK_IMAGE;

  if (image.startsWith('/uploads/')) {
    return `${API_BASE_URL}${image}`;
  }

  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image;
  }

  return FALLBACK_IMAGE;
};

const categories = [
  { name: 'All Events', icon: Sparkles },
  { name: 'Music', icon: Music },
  { name: 'Technology', icon: Monitor },
  { name: 'Business', icon: Briefcase },
  { name: 'Sports', icon: Trophy },
  { name: 'Education', icon: GraduationCap },
  { name: 'Arts', icon: Palette },
];

const formatDate = (dateString) => {
  const date = new Date(`${String(dateString).slice(0, 10)}T00:00:00`);

  return {
    day: date.getDate(),
    month: date.toLocaleDateString('en-US', { month: 'short' }),
    full: date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
  };
};

const formatTime = (time) => {
  if (!time) return '';

  const [hours, minutes] = String(time).split(':');
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

function Events() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Events');
  const [priceFilter, setPriceFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-asc');

  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getAllEvents();
        setEvents(data);
      } catch (err) {
        setError(err.message || 'Unable to load events.');
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + 7);

    const endOfMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0
    );

    let result = events.filter((event) => {
      const eventDate = new Date(
        `${String(event.date).slice(0, 10)}T00:00:00`
      );

      const search = searchTerm.toLowerCase();

      const matchesSearch =
        String(event.title).toLowerCase().includes(search) ||
        String(event.location).toLowerCase().includes(search) ||
        String(event.category).toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === 'All Events' ||
        event.category === selectedCategory;

      const price = Number(event.price);

      const matchesPrice =
        priceFilter === 'all' ||
        (priceFilter === 'free' && price === 0) ||
        (priceFilter === 'paid' && price > 0);

      const matchesDate =
        dateFilter === 'all' ||
        (dateFilter === 'week' &&
          eventDate >= today &&
          eventDate <= endOfWeek) ||
        (dateFilter === 'month' &&
          eventDate >= today &&
          eventDate <= endOfMonth);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice &&
        matchesDate &&
        eventDate >= today
      );
    });

    result.sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.date) - new Date(a.date);
      }

      if (sortBy === 'price-asc') {
        return Number(a.price) - Number(b.price);
      }

      if (sortBy === 'price-desc') {
        return Number(b.price) - Number(a.price);
      }

      return new Date(a.date) - new Date(b.date);
    });

    return result;
  }, [
    events,
    searchTerm,
    selectedCategory,
    priceFilter,
    dateFilter,
    sortBy,
  ]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All Events');
    setPriceFilter('all');
    setDateFilter('all');
    setSortBy('date-asc');
  };

  const handleViewDetails = (event) => {
    navigate(`/events/${event.id}`, {
      state: { event },
    });
  };

  return (
    <main className="events-page">
      <section className="events-hero">
        <div className="events-hero-glow events-glow-one"></div>
        <div className="events-hero-glow events-glow-two"></div>

        <div className="events-hero-content">
          <div className="events-hero-badge">
            <Sparkles size={15} />
            <span>DISCOVER EXPERIENCES</span>
          </div>

          <h1>
            Find Your Next
            <span> Unforgettable Event</span>
          </h1>

          <p>
            Explore exciting events, connect with amazing people and
            create memories that last forever.
          </p>

          <div className="events-hero-stats">
            <div>
              <strong>{events.length}+</strong>
              <span>Events to explore</span>
            </div>

            <div className="events-stat-divider"></div>

            <div>
              <strong>{categories.length - 1}</strong>
              <span>Event categories</span>
            </div>

            <div className="events-stat-divider"></div>

            <div>
              <strong>24/7</strong>
              <span>Discover anytime</span>
            </div>
          </div>
        </div>
      </section>

      <section className="events-search-section">
        <div className="events-search-box">
          <Search size={21} />

          <input
            type="text"
            placeholder="Search events, categories or locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {searchTerm && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </section>

      <section className="all-events-section">
        <div className="all-events-container">
          <div className="events-section-heading">
            <div>
              <span className="events-eyebrow">EXPLORE EVENTIFY</span>
              <h2>Discover All Events</h2>
              <p>
                Find the perfect experience for your next adventure.
              </p>
            </div>

            <div className="events-count">
              <CalendarCheck size={18} />
              <span>{filteredEvents.length} Events Found</span>
            </div>
          </div>

          <div className="events-category-list">
            {categories.map((category) => {
              const CategoryIcon = category.icon;

              return (
                <button
                  key={category.name}
                  type="button"
                  className={`events-category-btn ${
                    selectedCategory === category.name ? 'active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  <CategoryIcon size={17} />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

          <div className="events-filter-toolbar">
            <div className="events-filter-title">
              <SlidersHorizontal size={18} />
              <span>Filter Events</span>
            </div>

            <div className="events-filter-controls">
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                aria-label="Filter by date"
              >
                <option value="all">Any Date</option>
                <option value="week">Next 7 Days</option>
                <option value="month">This Month</option>
              </select>

              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                aria-label="Filter by price"
              >
                <option value="all">All Prices</option>
                <option value="free">Free Events</option>
                <option value="paid">Paid Events</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort events"
              >
                <option value="date-asc">Upcoming First</option>
                <option value="date-desc">Latest Date</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              <button
                type="button"
                className="clear-filters-btn"
                onClick={clearFilters}
              >
                Clear All
              </button>
            </div>
          </div>

          {loading ? (
            <div className="events-empty-state">
              <h3>Loading Events...</h3>
              <p>Please wait while we retrieve events from Eventify.</p>
            </div>
          ) : error ? (
            <div className="events-empty-state">
              <h3>Unable to Load Events</h3>
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>
                Try Again
              </button>
            </div>
          ) : filteredEvents.length > 0 ? (
            <div className="all-events-grid">
              {filteredEvents.map((event) => {
                const date = formatDate(event.date);
                const price = Number(event.price);

                return (
                  <article className="all-event-card" key={event.id}>
                    <div className="all-event-image-wrapper">
                      <img
                        src={getImageUrl(event.image)}
                        alt={event.title}
                        loading="lazy"
                        onError={(e) => {
                          if (e.currentTarget.src !== FALLBACK_IMAGE) {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }
                        }}
                      />

                      <span className="all-event-category">
                        {event.category}
                      </span>

                      <div className="all-event-date">
                        <strong>{date.day}</strong>
                        <span>{date.month}</span>
                      </div>
                    </div>

                    <div className="all-event-content">
                      <h3>{event.title}</h3>

                      <div className="all-event-meta">
                        <div>
                          <CalendarDays size={16} />
                          <span>{date.full}</span>
                        </div>

                        <div>
                          <Clock size={16} />
                          <span>{formatTime(event.time)}</span>
                        </div>

                        <div>
                          <MapPin size={16} />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      <div className="all-event-card-footer">
                        <div className="all-event-price">
                          <span>{price === 0 ? 'Entry' : 'Starting from'}</span>

                          <strong>
                            {price === 0
                              ? 'FREE'
                              : `LKR ${price.toLocaleString('en-US')}`}
                          </strong>
                        </div>

                        <button
                          type="button"
                          className="event-details-btn"
                          onClick={() => handleViewDetails(event)}
                        >
                          Details
                          <ArrowUpRight size={17} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="events-empty-state">
              <div className="events-empty-icon">
                <Search size={30} />
              </div>

              <h3>No Events Found</h3>

              <p>
                We couldn't find events matching your search or filters.
                Try changing your search criteria.
              </p>

              <button type="button" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="events-create-cta">
        <div className="events-create-cta-content">
          <div className="events-create-icon">
            <Users size={25} />
          </div>

          <span>HAVE SOMETHING TO SHARE?</span>

          <h2>Create Your Own Event</h2>

          <p>
            Bring people together, share your passion and create
            unforgettable experiences with Eventify.
          </p>

          <button
            type="button"
            onClick={() => navigate('/organizer/events')}
          >
            Manage Events
            <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
    </main>
  );
}

export default Events;
