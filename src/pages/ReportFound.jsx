
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/sampleItems';
import { saveItem } from '../services/storage';

function ReportFound() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    category: CATEGORIES[0],
    description: '',
    location: '',
    date: '',
    contact: '',
  });

  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove the error when the user corrects a field
    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));

    setStatusMessage('');
  };

  // Validate form data
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter the item name.';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category.';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Please enter the item description.';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Please enter where you found the item.';
    }

    if (!formData.date) {
      newErrors.date = 'Please select the date found.';
    }

    const contact = formData.contact.trim();

    if (!contact) {
      newErrors.contact = 'Please enter contact information.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^\+?[\d\s()-]{7,20}$/;

      const isValidEmail = emailRegex.test(contact);
      const isValidPhone =
        phoneRegex.test(contact) &&
        (contact.match(/\d/g) || []).length >= 7;

      const isHelpDesk = /help\s*desk|campus\s*desk/i.test(contact);

      if (!isValidEmail && !isValidPhone && !isHelpDesk) {
        newErrors.contact =
          'Enter a valid email, phone number, or campus help desk location.';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const savedItem = saveItem({
    ...formData,
    status: 'found',
  });

  if (!savedItem) {
    alert('Unable to save your item. Please try again.');
    return;
  }

  navigate(`/items/${savedItem.id}`);
};


  return (
    <div className="page-container">
      <h1>Report a Found Item</h1>

      <p className="page-subtitle">
        Help return a misplaced item by posting where you found it.
      </p>

      {statusMessage && (
        <p className="notice-banner" role="status">
          {statusMessage}
        </p>
      )}

      <form
        className="basic-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-group">
          <label htmlFor="found-name">Item Name</label>

          <input
            id="found-name"
            name="name"
            type="text"
            placeholder="e.g., Blue Student ID Lanyard"
            value={formData.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            required
          />

          {errors.name && (
            <p className="field-error">{errors.name}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="found-category">Category</label>

          <select
            id="found-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            aria-invalid={!!errors.category}
            required
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {errors.category && (
            <p className="field-error">{errors.category}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="found-description">Description</label>

          <textarea
            id="found-description"
            name="description"
            rows="4"
            placeholder="Describe the item you found..."
            value={formData.description}
            onChange={handleChange}
            aria-invalid={!!errors.description}
            required
          />

          {errors.description && (
            <p className="field-error">{errors.description}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="found-location">Found Location</label>

          <input
            id="found-location"
            name="location"
            type="text"
            placeholder="e.g., Engineering Block B Cafeteria"
            value={formData.location}
            onChange={handleChange}
            aria-invalid={!!errors.location}
            required
          />

          {errors.location && (
            <p className="field-error">{errors.location}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="found-date">Date Found</label>

          <input
            id="found-date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            aria-invalid={!!errors.date}
            required
          />

          {errors.date && (
            <p className="field-error">{errors.date}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="found-contact">Contact Information</label>

          <input
            id="found-contact"
            name="contact"
            type="text"
            placeholder="Email, phone, or campus help desk location"
            value={formData.contact}
            onChange={handleChange}
            aria-invalid={!!errors.contact}
            required
          />

          {errors.contact && (
            <p className="field-error">{errors.contact}</p>
          )}
        </div>

        <button type="submit" className="btn-primary">
          Submit Found Report
        </button>
      </form>
    </div>
  );
}

export default ReportFound;
