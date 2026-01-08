// Utility function to convert photo UUID to full image URL
export const getImageUrl = (photoUuid, defaultImage = null) => {
  if (!photoUuid) return defaultImage;
  
  // If it's already a full URL (http/https) or base64, return as is
  if (
    photoUuid.startsWith('data:') || 
    photoUuid.startsWith('http://') || 
    photoUuid.startsWith('https://')
  ) {
    return photoUuid;
  }
  
  // If it's a UUID, construct the API URL
  return `https://messenger-app.cc/kek/files/get?uuid=${photoUuid}`;
};

// Utility function to handle image load errors
export const handleImageError = (e, fallbackSrc) => {
  if (fallbackSrc) {
    e.target.src = fallbackSrc;
  }
};