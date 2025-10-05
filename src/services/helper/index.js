const removeEmptyFields = (obj) => {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    // Check if value is empty:
    if (
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "")
    ) {
      return acc; // skip this key
    }
    acc[key] = value;
    return acc;
  }, {});
}

export default {removeEmptyFields}