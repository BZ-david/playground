
// Validate Linkedin
export const validateLinkedIn = (url: string) => {
  return /^(https?:\/\/)?([\w\d]+\.)?linkedin\.com/.test(url);
};

// Validate Facebook
export const validateFacebook = (url: string) => {
  return /^(https?:\/\/)?([\w\d]+\.)?facebook\.com/.test(url);
};

// Validate Twitter
export const validateTwitter = (url: string) => {
  // return /^(https?:\/\/)?([\w\d]+\.)?twitter\.com/.test(url);
  return /^(https?:\/\/)?([\w\d]+\.)?x\.com/.test(url);
};

// Validate Instagram
export const validateInstagram = (url: string) => {
  return /^(https?:\/\/)?([\w\d]+\.)?instagram\.com/.test(url);
};