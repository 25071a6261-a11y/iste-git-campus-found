
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/sampleItems';
import { saveItem } from '../services/storage';

function ReportLost() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    category: CATEGORIES[0],
    description: '',
    location: '',
    date: '',
    contact: '',
  });

  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatusMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check required fields
    if (
      !formData.name.trim() ||
      !formData.category ||
      !formData.description.trim() ||
      !formData.location.trim() ||
      !formData.date ||
      !formData.contact.trim()
    ) {
      setStatusMessage('Please fill in all required fields.');
      return;
    }

    // Validate date
    const selectedDate = new Date(`${formData.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(selectedDate.getTime()) || selectedDate > today) {
      setStatusMessage('Please select a valid date that is not in the future.');
      return;
    }

    // Validate contact information
    const contact = formData.contact.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[0-9\s()-]{10,15}$/;

    if (!emailPattern.test(contact) && !phonePattern.test(contact)) {
      setStatusMessage('Please enter a valid email address or phone number.');
      return;
    }

    // Save item to LocalStorage
    const savedItem = saveItem({
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
      location: formData.location.trim(),
      contact,
      status: 'lost',
    });

    if (!savedItem) {
      setStatusMessage('Unable to save your report. Please try again.');
      return;
    }

    // Navigate to item details
    navigate(`/items/${savedItem.id}`);
  };

  return (
    <div className="page-container">
      <h1>Report a Lost Item</h1>

      <p className="page-subtitle">
        Fill out the details below if you misplaced an item on campus.
      </p>

      {statusMessage && (
        <p className="notice-banner" role="alert">
          {statusMessage}
        </p>
      )}

      <form className="basic-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="lost-name">Item Name</label>
          <input
            id="lost-name"
            name="name"
            type="text"
            placeholder="e.g., Black Dell Laptop Charger"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lost-category">Category</label>
          <select
            id="lost-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="lost-description">Description</label>
          <textarea
            id="lost-description"
            name="description"
            rows="4"
            placeholder="Color, brand, stickers, or identifying details..."
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lost-location">Last Seen Location</label>
          <input
            id="lost-location"
            name="location"
            type="text"
            placeholder="e.g., Central Library 2nd Floor"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lost-date">Date Lost</label>
          <input
            id="lost-date"
            name="date"
            type="date"
            max={new Date(
              Date.now() - new Date().getTimezoneOffset() * 60000
            ).toISOString().slice(0, 10)}
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lost-contact">Contact Information</label>
          <input
            id="lost-contact"
            name="contact"
            type="text"
            placeholder="Campus email or phone number"
            value={formData.contact}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn-primary">
          Submit Lost Report
        </button>
      </form>
    </div>
  );
}

export default ReportLost;
