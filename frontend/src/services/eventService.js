
const API_URL = 'http://localhost:5000/api/events';

const getToken = () => {
    return localStorage.getItem('eventify-token');
};

const getHeaders = (isFormData = false) => {
    const token = getToken();

    return {
        ...(!isFormData ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {})
    };
};

// Prepare event data
const prepareEventData = (eventData) => {
    if (eventData.imageFile) {
        const formData = new FormData();

        Object.entries(eventData).forEach(([key, value]) => {
            if (key === 'imageFile' || value === undefined || value === null) {
                return;
            }

            if (key === 'image') {
                return;
            }

            formData.append(key, value);
        });

        formData.append('image', eventData.imageFile);

        return {
            body: formData,
            isFormData: true
        };
    }

    return {
        body: JSON.stringify(eventData),
        isFormData: false
    };
};

// GET ALL EVENTS
export const getAllEvents = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Failed to load events.');
    }

    return data.events;
};

// GET SINGLE EVENT
export const getEventById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Event not found.');
    }

    return data.event;
};

// GET MY EVENTS
export const getMyEvents = async () => {
    const response = await fetch(`${API_URL}/my-events`, {
        headers: getHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Failed to load your events.');
    }

    return data.events;
};

// CREATE EVENT
export const createEvent = async (eventData) => {
    const prepared = prepareEventData(eventData);

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: getHeaders(prepared.isFormData),
        body: prepared.body
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Failed to create event.');
    }

    return data;
};

// UPDATE EVENT
export const updateEvent = async (id, eventData) => {
    const prepared = prepareEventData(eventData);

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: getHeaders(prepared.isFormData),
        body: prepared.body
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Failed to update event.');
    }

    return data;
};

// DELETE EVENT
export const deleteEvent = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Failed to delete event.');
    }

    return data;
};
