
import { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  MapPin,
  X,
  Save,
  Image,
  Upload,
  ImageOff,
} from 'lucide-react';

import {
  getMyEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../services/eventService';

import './OrganizerEvents.css';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/api\/?$/, '');

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85';

const initialForm = {
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  price: '0',
  capacity: '',
  category: 'Music',
  image: '',
};

const categories = [
  'Music',
  'Technology',
  'Business',
  'Sports',
  'Education',
  'Arts',
  'Other',
];

const getImageUrl = (image) => {
  if (!image) return FALLBACK_IMAGE;

  if (image.startsWith('/uploads/')) {
    return `${API_BASE_URL}${image}`;
  }

  return image;
};

function OrganizerEvents() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!imageFile) {
      setImagePreview('');
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getMyEvents();
      setEvents(data);
    } catch (err) {
      setError(err.message || 'Unable to load events.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!allowedTypes.includes(file.type)) {
      setError('Please select a JPG, PNG or WEBP image.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must not exceed 5MB.');
      e.target.value = '';
      return;
    }

    setError('');
    setImageFile(file);

    // A newly selected file replaces the previous URL.
    setForm((previous) => ({
      ...previous,
      image: '',
    }));
  };

  const removeImage = () => {
    setImageFile(null);

    setForm((previous) => ({
      ...previous,
      image: '',
    }));

    const fileInput = document.getElementById('event-image-file');

    if (fileInput) {
      fileInput.value = '';
    }
  };

  const openCreateForm = () => {
    setForm(initialForm);
    setImageFile(null);
    setEditingId(null);
    setError('');
    setSuccess('');
    setShowForm(true);
  };

  const openEditForm = (event) => {
    setForm({
      title: event.title || '',
      description: event.description || '',
      date: String(event.date).slice(0, 10),
      time: String(event.time).slice(0, 5),
      location: event.location || '',
      price: String(event.price ?? 0),
      capacity: String(event.capacity ?? ''),
      category: event.category || 'Other',
      image: event.image || '',
    });

    setImageFile(null);
    setEditingId(event.id);
    setError('');
    setSuccess('');
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
    setImageFile(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError('');
      setSuccess('');

      const eventData = {
        ...form,
        price: Number(form.price),
        capacity: Number(form.capacity),
        imageFile,
      };

      if (editingId) {
        await updateEvent(editingId, eventData);
        setSuccess('Event updated successfully.');
      } else {
        await createEvent(eventData);
        setSuccess('Event created successfully.');
      }

      closeForm();
      await loadEvents();

    } catch (err) {
      setError(err.message || 'Unable to save event.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this event?'
    );

    if (!confirmed) return;

    try {
      setError('');
      setSuccess('');

      await deleteEvent(id);

      setSuccess('Event deleted successfully.');
      await loadEvents();

    } catch (err) {
      setError(err.message || 'Unable to delete event.');
    }
  };

  const currentPreview = imageFile
    ? imagePreview
    : form.image
      ? getImageUrl(form.image)
      : '';

  return (
    <main className="organizer-events-page">
      <section className="organizer-events-header">
        <div>
          <span className="organizer-eyebrow">
            EVENTIFY ORGANIZER PANEL
          </span>

          <h1>Manage Your Events</h1>

          <p>
            Create, update and manage your events from one place.
          </p>
        </div>

        <button
          className="organizer-create-btn"
          onClick={openCreateForm}
        >
          <Plus size={19} />
          Create Event
        </button>
      </section>

      <section className="organizer-events-content">
        {error && (
          <div className="organizer-message error">
            {error}
          </div>
        )}

        {success && (
          <div className="organizer-message success">
            {success}
          </div>
        )}

        <div className="organizer-events-summary">
          <div>
            <span>Total Events</span>
            <strong>{events.length}</strong>
          </div>
        </div>

        {loading ? (
          <div className="organizer-empty">
            Loading your events...
          </div>
        ) : events.length === 0 ? (
          <div className="organizer-empty">
            <CalendarDays size={35} />
            <h2>No Events Yet</h2>
            <p>Create your first event to get started.</p>

            <button onClick={openCreateForm}>
              <Plus size={18} />
              Create Your First Event
            </button>
          </div>
        ) : (
          <div className="organizer-events-grid">
            {events.map((event) => (
              <article
                className="organizer-event-card"
                key={event.id}
              >
                <div className="organizer-event-image">
                  <img
                    src={getImageUrl(event.image)}
                    alt={event.title}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />

                  <span>{event.category}</span>
                </div>

                <div className="organizer-event-info">
                  <h3>{event.title}</h3>

                  <p>
                    <CalendarDays size={16} />
                    {String(event.date).slice(0, 10)}
                  </p>

                  <p>
                    <MapPin size={16} />
                    {event.location}
                  </p>

                  <div className="organizer-event-footer">
                    <strong>
                      {Number(event.price) === 0
                        ? 'FREE'
                        : `LKR ${Number(event.price).toLocaleString('en-US')}`}
                    </strong>

                    <span>{event.capacity} Seats</span>
                  </div>

                  <div className="organizer-event-actions">
                    <button
                      type="button"
                      className="organizer-edit-btn"
                      onClick={() => openEditForm(event)}
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="organizer-delete-btn"
                      onClick={() => handleDelete(event.id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {showForm && (
        <div className="organizer-modal-overlay">
          <div className="organizer-event-modal">
            <div className="organizer-modal-header">
              <div>
                <span>EVENTIFY</span>
                <h2>
                  {editingId ? 'Update Event' : 'Create New Event'}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeForm}
                aria-label="Close form"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="organizer-form-grid">
                <label>
                  Event Title *
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    maxLength={150}
                    required
                    placeholder="Enter event title"
                  />
                </label>

                <label>
                  Category *
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Event Date *
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Event Time *
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="organizer-full-width">
                  Location *
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    maxLength={255}
                    required
                    placeholder="Enter event location"
                  />
                </label>

                <label>
                  Ticket Price (LKR) *
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </label>

                <label>
                  Capacity *
                  <input
                    type="number"
                    name="capacity"
                    value={form.capacity}
                    onChange={handleChange}
                    min="1"
                    step="1"
                    required
                    placeholder="Maximum attendees"
                  />
                </label>

                <div className="organizer-full-width organizer-upload-section">
                  <span className="organizer-upload-label">
                    Event Image
                  </span>

                  {currentPreview ? (
                    <div className="organizer-image-preview">
                      <img
                        src={currentPreview}
                        alt="Event preview"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />

                      <button
                        type="button"
                        className="organizer-remove-image"
                        onClick={removeImage}
                        aria-label="Remove event image"
                      >
                        <X size={17} />
                        Remove Image
                      </button>
                    </div>
                  ) : (
                    <label
                      htmlFor="event-image-file"
                      className="organizer-upload-box"
                    >
                      <Upload size={28} />
                      <strong>Choose an image from your computer</strong>
                      <span>JPG, PNG or WEBP · Maximum 5MB</span>
                    </label>
                  )}

                  <input
                    id="event-image-file"
                    className="organizer-file-input"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                  />

                  {currentPreview && (
                    <label
                      htmlFor="event-image-file"
                      className="organizer-change-image"
                    >
                      <Image size={16} />
                      Choose another image
                    </label>
                  )}

                  <div className="organizer-image-url-option">
                    <span>Or use an image URL</span>

                    <div className="organizer-image-input">
                      <Image size={18} />
                      <input
                        type="url"
                        name="image"
                        value={form.image}
                        onChange={(e) => {
                          setImageFile(null);
                          handleChange(e);
                        }}
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                  </div>
                </div>

                <label className="organizer-full-width">
                  Description
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Describe your event..."
                  />
                </label>
              </div>

              {error && (
                <div className="organizer-message error">
                  {error}
                </div>
              )}

              <div className="organizer-form-actions">
                <button
                  type="button"
                  className="organizer-cancel-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="organizer-save-btn"
                  disabled={saving}
                >
                  <Save size={17} />
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update Event'
                      : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default OrganizerEvents;
