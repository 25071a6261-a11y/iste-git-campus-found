
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Mail,
  MapPin,
  Tag,
  Copy,
  CheckCircle2,
} from 'lucide-react';

import { getItemById, updateItem } from '../services/storage';

function ItemDetails() {
  const { id } = useParams();

  const [item, setItem] = useState(() => getItemById(id));
  const [message, setMessage] = useState('');

  // Handle invalid item IDs
  if (!item) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <h1>Item Not Found</h1>

          <p>
            Sorry, we couldn't find the item you're looking for.
            It may have been removed or the ID may be incorrect.
          </p>

          <Link to="/browse" className="btn-primary">
            Back to Browse Items
          </Link>
        </div>
      </div>
    );
  }

  // Copy contact information
  const handleCopyContact = async () => {
    try {
      await navigator.clipboard.writeText(item.contact);

      setMessage('Contact information copied successfully!');
    } catch (error) {
      console.error('Unable to copy contact:', error);

      setMessage(
        'Unable to copy contact information. Please copy it manually.'
      );
    }
  };

  // Mark item as claimed or returned
  const handleMarkResolved = () => {
    if (item.resolved) {
      setMessage('This item has already been marked as resolved.');
      return;
    }

    const updatedItem = updateItem(item.id, {
      resolved: true,
    });

    if (!updatedItem) {
      setMessage('Unable to update item. Please try again.');
      return;
    }

    setItem(updatedItem);
    setMessage('Item successfully marked as claimed / returned!');
  };

  return (
    <div className="page-container">

      {/* Back Navigation */}
      <Link to="/browse" className="back-link">
        <ArrowLeft size={16} />
        Back to Browse Items
      </Link>

      <div className="details-box">

        {/* Item Header */}
        <div className="details-header">
          <h1>{item.name}</h1>

          <span className={`status-badge status-${item.status}`}>
            {item.status === 'lost' ? 'LOST ITEM' : 'FOUND ITEM'}
          </span>
        </div>

        {/* Resolved Status */}
        {item.resolved && (
          <p className="notice-banner">
            <CheckCircle2 size={16} />
            This item has been claimed / returned.
          </p>
        )}

        {/* Item Description */}
        <p className="details-description">
          {item.description}
        </p>

        {/* Item Information */}
        <div className="details-meta">

          <p>
            <Tag size={16} />
            <strong>Category:</strong> {item.category}
          </p>

          <p>
            <MapPin size={16} />
            <strong>
              {item.status === 'lost'
                ? 'Last Seen Location:'
                : 'Found Location:'}
            </strong>
            {item.location}
          </p>

          <p>
            <Calendar size={16} />
            <strong>
              {item.status === 'lost'
                ? 'Date Lost:'
                : 'Date Found:'}
            </strong>
            {item.date}
          </p>

          <p>
            <Mail size={16} />
            <strong>Contact:</strong>
            {item.contact}
          </p>

        </div>

        {/* Action Buttons */}
        <div className="details-actions">

          <button
            type="button"
            className="btn-secondary"
            onClick={handleCopyContact}
          >
            <Copy size={16} />
            Copy Contact
          </button>

          <button
            type="button"
            className="btn-primary"
            onClick={handleMarkResolved}
            disabled={item.resolved}
          >
            <CheckCircle2 size={16} />
            {item.resolved
              ? 'Already Resolved'
              : 'Mark as Claimed / Returned'}
          </button>

        </div>

        {/* Feedback Message */}
        {message && (
          <p className="notice-banner" role="status">
            {message}
          </p>
        )}

      </div>
    </div>
  );
}

export default ItemDetails;
