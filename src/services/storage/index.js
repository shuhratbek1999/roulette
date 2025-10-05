const storage = {
  get: (key) => {
    if (typeof window !== "undefined") {
      return (localStorage && localStorage.getItem(key)) || null;
    }
  },
  set: (key, value) => {
    if (typeof window !== "undefined") {
      if (!value || value.length <= 0) {
        return;
      }

      if (typeof window !== "undefined") {
        if (localStorage) {
          localStorage.setItem(key, value);
        }
      }
    }
  },
  remove: key => {
    if (window.localStorage && window.localStorage[key]) {
      window.localStorage.removeItem(key);
      return true;
    }
  },
  clear: () => window.localStorage.clear()
};

export default storage;
