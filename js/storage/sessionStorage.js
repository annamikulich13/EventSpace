class SessionStorageService {
  constructor() {
    this.storage = window.sessionStorage;
  }

  set(key, value) {
    try {
      const item = {
        value: value,
        timestamp: new Date().getTime(),
      };
      const serializedValue = JSON.stringify(item);
      this.storage.setItem(key, serializedValue);
      return true;
    } catch (error) {
      console.error('Error saving to sessionStorage:', error);
      return false;
    }
  }

  get(key, defaultValue = null, maxAge = null) {
    try {
      const item = this.storage.getItem(key);
      if (!item) return defaultValue;

      const parsedItem = JSON.parse(item);

      if (maxAge && new Date().getTime() - parsedItem.timestamp > maxAge) {
        this.remove(key);
        return defaultValue;
      }

      return parsedItem.value;
    } catch (error) {
      console.error('Error reading from sessionStorage:', error);
      return defaultValue;
    }
  }

  remove(key) {
    try {
      this.storage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from sessionStorage:', error);
      return false;
    }
  }

  getAllKeys() {
    return Object.keys(this.storage);
  }

  hasValid(key, maxAge = null) {
    return this.get(key, null, maxAge) !== null;
  }

  clearExpired() {
    const now = new Date().getTime();
    const maxAge = 3600000;

    Object.keys(this.storage).forEach((key) => {
      const item = this.storage.getItem(key);
      if (item) {
        try {
          const parsedItem = JSON.parse(item);
          if (now - parsedItem.timestamp > maxAge) {
            this.remove(key);
          }
        } catch (error) {
          this.remove(key);
        }
      }
    });
  }
}

export default SessionStorageService;
