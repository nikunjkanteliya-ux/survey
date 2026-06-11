/**
 * Agency Manager Utility Functions
 * Maps manager roles to their respective verification modules
 */

/**
 * Get the module type from manager's roleKey
 * @param {string} roleKey - Manager's role key (FI_MANAGER, FCU_MANAGER, etc.)
 * @returns {string} - Module code (FI, FCU, PD, Legal, Valuation)
 */
export function getModuleFromRole(roleKey) {
  const mapping = {
    'FI_MANAGER': 'FI',
    'FCU_MANAGER': 'FCU',
    'PD_MANAGER': 'PD',
    'LEGAL_MANAGER': 'Legal',
    'VALUATION_MANAGER': 'Valuation',
  };
  return mapping[roleKey] || 'FI'; // Default to FI if unknown
}

/**
 * Get module display name
 * @param {string} module - Module code
 * @returns {string} - Display name
 */
export function getModuleDisplayName(module) {
  const names = {
    'FI': 'Field Investigation',
    'FCU': 'Financial Credit Unit',
    'PD': 'Personal Discussion',
    'Legal': 'Legal Opinion',
    'Valuation': 'Property Valuation',
  };
  return names[module] || module;
}

/**
 * Get agent prefix from module
 * @param {string} module - Module code
 * @returns {string} - Agent prefix (e.g., FI_AGENT, FCU_AGENT)
 */
export function getAgentPrefix(module) {
  const prefixes = {
    'FI': 'FI_AGENT',
    'FCU': 'FCU_AGENT',
    'PD': 'PD_USER',
    'Legal': 'FI_AGENT', // Legal uses FI agents
    'Valuation': 'FI_AGENT', // Valuation uses FI agents
  };
  return prefixes[module] || 'FI_AGENT';
}

/**
 * Get module theme colors
 * @param {string} module - Module code
 * @returns {object} - Color palette for the module
 */
export function getModuleColors(module) {
  const colors = {
    'FI': {
      primary: '#0d4689',
      light: '#DBEAFE',
      gradient: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
    },
    'FCU': {
      primary: '#DC2626',
      light: '#FEE2E2',
      gradient: 'linear-gradient(135deg, #FEE2E2 0%, #FECACA 100%)',
    },
    'PD': {
      primary: '#D97706',
      light: '#FEF3C7',
      gradient: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
    },
    'Legal': {
      primary: '#7C3AED',
      light: '#EDE9FE',
      gradient: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)',
    },
    'Valuation': {
      primary: '#059669',
      light: '#D1FAE5',
      gradient: 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)',
    },
  };
  return colors[module] || colors['FI'];
}

/**
 * Check if manager has permission for specific action
 * @param {string} roleKey - Manager's role key
 * @param {string} action - Action to check (allocate, review, approve, etc.)
 * @returns {boolean} - Whether action is permitted
 */
export function hasManagerPermission(roleKey, action) {
  const permissions = {
    'FI_MANAGER': ['allocate', 'review', 'reassign', 'export'],
    'FCU_MANAGER': ['allocate', 'review', 'reassign', 'export'],
    'PD_MANAGER': ['allocate', 'review', 'reassign', 'export'],
    'LEGAL_MANAGER': ['allocate', 'review', 'reassign', 'export'],
    'VALUATION_MANAGER': ['allocate', 'review', 'reassign', 'export'],
  };
  
  const rolePermissions = permissions[roleKey] || [];
  return rolePermissions.includes(action);
}
