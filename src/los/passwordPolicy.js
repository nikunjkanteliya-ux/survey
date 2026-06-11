/**
 * Password Policy Management
 * 
 * Handles password expiry, validation, and reset requirements
 */

const PASSWORD_EXPIRY_DAYS = 90; // Password expires after 90 days
const PASSWORD_HISTORY_COUNT = 5; // Cannot reuse last 5 passwords

/**
 * Check if password has expired
 * @param {Date} lastPasswordChange - Last password change date
 * @returns {boolean} - True if password has expired
 */
export function isPasswordExpired(lastPasswordChange) {
  if (!lastPasswordChange) return true;
  
  const expiryDate = new Date(lastPasswordChange);
  expiryDate.setDate(expiryDate.getDate() + PASSWORD_EXPIRY_DAYS);
  
  return new Date() > expiryDate;
}

/**
 * Get days until password expires
 * @param {Date} lastPasswordChange - Last password change date
 * @returns {number} - Days until expiry (negative if expired)
 */
export function getDaysUntilExpiry(lastPasswordChange) {
  if (!lastPasswordChange) return 0;
  
  const expiryDate = new Date(lastPasswordChange);
  expiryDate.setDate(expiryDate.getDate() + PASSWORD_EXPIRY_DAYS);
  
  const daysRemaining = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
  return daysRemaining;
}

/**
 * Check if user should be warned about password expiry
 * @param {Date} lastPasswordChange - Last password change date
 * @returns {boolean} - True if warning should be shown (< 7 days)
 */
export function shouldWarnPasswordExpiry(lastPasswordChange) {
  const daysRemaining = getDaysUntilExpiry(lastPasswordChange);
  return daysRemaining > 0 && daysRemaining <= 7;
}

/**
 * Validate password against policy
 * @param {string} password - Password to validate
 * @returns {Object} - { valid: boolean, errors: string[] }
 */
export function validatePassword(password) {
  const errors = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Check if password was used recently
 * @param {string} newPassword - New password (hashed)
 * @param {string[]} passwordHistory - Array of previous password hashes
 * @returns {boolean} - True if password was used recently
 */
export function isPasswordReused(newPassword, passwordHistory = []) {
  return passwordHistory.slice(0, PASSWORD_HISTORY_COUNT).includes(newPassword);
}

/**
 * Get user's password metadata from localStorage
 * @param {string} email - User email
 * @returns {Object} - Password metadata
 */
export function getPasswordMetadata(email) {
  try {
    const metadata = localStorage.getItem(`pwd_meta_${email}`);
    return metadata ? JSON.parse(metadata) : null;
  } catch {
    return null;
  }
}

/**
 * Save user's password metadata to localStorage
 * @param {string} email - User email
 * @param {Object} metadata - Password metadata
 */
export function savePasswordMetadata(email, metadata) {
  try {
    localStorage.setItem(`pwd_meta_${email}`, JSON.stringify(metadata));
  } catch (error) {
    console.error('Failed to save password metadata:', error);
  }
}

/**
 * Update password change timestamp
 * @param {string} email - User email
 * @param {string} passwordHash - New password hash
 */
export function recordPasswordChange(email, passwordHash) {
  const metadata = getPasswordMetadata(email) || {
    passwordHistory: [],
    lastPasswordChange: null
  };
  
  // Add to history (keep last 5)
  metadata.passwordHistory = [
    passwordHash,
    ...metadata.passwordHistory
  ].slice(0, PASSWORD_HISTORY_COUNT);
  
  metadata.lastPasswordChange = new Date().toISOString();
  
  savePasswordMetadata(email, metadata);
}

/**
 * Simple hash function for demo purposes
 * In production, use proper hashing (bcrypt, etc.) on backend
 * @param {string} password - Password to hash
 * @returns {string} - Hashed password
 */
export function hashPassword(password) {
  // This is a simple hash for demo purposes only
  // In production, use proper backend hashing
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

export const PASSWORD_POLICY = {
  expiryDays: PASSWORD_EXPIRY_DAYS,
  historyCount: PASSWORD_HISTORY_COUNT,
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecialChar: true
};
