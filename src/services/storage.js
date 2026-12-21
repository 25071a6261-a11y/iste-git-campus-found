
import sampleItems from '../data/sampleItems';

const STORAGE_KEY = 'campus_lost_found_items';

// Get all items and sort by newest submission first
export function getItems() {
  try {
    const storedItems = localStorage.getItem(STORAGE_KEY);
    let items;

    if (storedItems === null) {
      items = sampleItems;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } else {
      items = JSON.parse(storedItems);

      if (!Array.isArray(items)) {
        items = sampleItems;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      }
    }

    // Sort all reports by submission date and time (newest first)
    return [...items].sort((a, b) => {
      const aTime = Date.parse(a.createdAt || a.date || '') || 0;
      const bTime = Date.parse(b.createdAt || b.date || '') || 0;

      return bTime - aTime;
    });

  } catch (error) {
    console.error('Error retrieving items:', error);
    return [];
  }
}

// Save a new item
export function saveItem(itemData) {
  try {
    const items = getItems();

    const newItem = {
      ...itemData,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      resolved: false,
    };

    const updatedItems = [...items, newItem];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedItems));

    return newItem;
  } catch (error) {
    console.error('Error saving item:', error);
    return null;
  }
}

// Get one item by ID
export function getItemById(id) {
  const items = getItems();

  return items.find(
    (item) => String(item.id) === String(id)
  ) || null;
}

// Update an existing item
export function updateItem(id, updates) {
  try {
    const items = getItems();

    const index = items.findIndex(
      (item) => String(item.id) === String(id)
    );

    if (index === -1) {
      return null;
    }

    const updatedItem = {
      ...items[index],
      ...updates,
    };

    const updatedItems = [...items];
    updatedItems[index] = updatedItem;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedItems)
    );

    return updatedItem;
  } catch (error) {
    console.error('Error updating item:', error);
    return null;
  }
}

// Reset items to sample data
export function resetStorage() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(sampleItems)
    );

    return true;
  } catch (error) {
    console.error('Error resetting storage:', error);
    return false;
  }
}
