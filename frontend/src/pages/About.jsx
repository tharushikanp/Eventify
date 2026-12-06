
import {
  CalendarDays,
  Users,
  Ticket,
  ShieldCheck,
  Sparkles,
  Target,
  Eye,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

import { Link } from 'react-router-dom';
import './About.css';

const features = [
  {
    icon: CalendarDays,
    title: 'Discover Events',
    description: 'Explore exciting events across different categories and find experiences you love.'
  },
  {
    icon: Ticket,
    title: 'Easy Ticket Booking',
    description: 'Book your tickets easily and access your digital tickets with QR codes.'
  },
  {
    icon: Users,
    title: 'Organizer Tools',
    description: 'Create, manage and monitor events with a dedicated organizer platform.'
  },
  {
    icon: ShieldCheck,
    title: 'Secure Experience',
    description: 'Enjoy a reliable event booking experience with secure account access.'
  }
];

function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-badge">
            <Sparkles size={15} /> ABOUT EVENTIFY
          </span>

          <h1>
            Bringing People Together
            <span> Through Experiences</span>
          </h1>

          <p>
            Eventify is an online event management platform designed
            to make discovering, organizing and booking events easier
            for everyone.
          </p>

          <Link to="/events" className="about-primary-btn">
            Explore Events <ArrowRight size={18} />
          </Link>
        </div>

        <div className="about-hero-visual">
          <div className="about-visual-card">
            <CalendarDays size={55} />
            <h3>Make Every Moment Count</h3>
            <p>Discover. Connect. Experience.</p>
            <div className="about-visual-decoration">
              <span>EVENTIFY</span>
              <Sparkles size={20} />
            </div>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-section-heading">
          <span>OUR STORY</span>
          <h2>What is Eventify?</h2>
          <p>
            One platform. Endless possibilities.
          </p>
        </div>

        <div className="about-story-content">
          <p>
            Eventify is an online event management system that connects
            event organizers with people looking for exciting experiences.
            From discovering upcoming events to booking tickets, Eventify
            brings the entire process into one convenient platform.
          </p>

          <p>
            Our goal is to simplify event management while helping
            communities connect, share experiences and create memorable
            moments.
          </p>
        </div>
      </section>

      <section className="about-mission-section">
        <div className="about-info-card">
          <div className="about-info-icon">
            <Target size={28} />
          </div>
          <span>OUR MISSION</span>
          <h2>Making Events Accessible</h2>
          <p>
            To simplify event discovery, ticket booking and event
            management through an easy-to-use digital platform.
          </p>
        </div>

        <div className="about-info-card">
          <div className="about-info-icon">
            <Eye size={28} />
          </div>
          <span>OUR VISION</span>
          <h2>Connecting Experiences</h2>
          <p>
            To create a connected event community where organizers
            and attendees can discover opportunities and share
            unforgettable experiences.
          </p>
        </div>
      </section>

      <section className="about-features-section">
        <div className="about-section-heading">
          <span>WHY EVENTIFY</span>
          <h2>Everything You Need</h2>
          <p>
            Powerful features for attendees and event organizers.
          </p>
        </div>

        <div className="about-features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="about-feature-card" key={index}>
                <div className="about-feature-icon">
                  <Icon size={27} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="about-benefits">
        <div className="about-section-heading">
          <span>BUILT FOR EVERYONE</span>
          <h2>One Platform, Two Experiences</h2>
        </div>

        <div className="about-benefits-grid">
          <div className="about-benefit-card">
            <h3>For Attendees</h3>
            <ul>
              <li><CheckCircle2 /> Discover upcoming events</li>
              <li><CheckCircle2 /> Book event tickets</li>
              <li><CheckCircle2 /> Manage your bookings</li>
              <li><CheckCircle2 /> Access QR code tickets</li>
            </ul>
          </div>

          <div className="about-benefit-card">
            <h3>For Organizers</h3>
            <ul>
              <li><CheckCircle2 /> Create and manage events</li>
              <li><CheckCircle2 /> Track ticket bookings</li>
              <li><CheckCircle2 /> View participant details</li>
              <li><CheckCircle2 /> Manage event activities</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <Sparkles size={28} />
        <h2>Ready to Discover Something Amazing?</h2>
        <p>
          Start exploring events and make your next experience memorable.
        </p>
        <Link to="/events" className="about-primary-btn">
          Get Started <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default About;
