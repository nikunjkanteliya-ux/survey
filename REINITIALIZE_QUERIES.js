/**
 * Script to reinitialize queries with Agency Manager data
 * Run this in browser console to populate "Queries to Me" tab
 */

// Clear existing queries
localStorage.removeItem('los_queries_v1');

// Import and call initialization
import { initializeSampleQueries } from './src/los/queries';

// Initialize
initializeSampleQueries();

console.log('✅ Queries reinitialized with Agency Manager data!');
console.log('📊 Refresh the page to see queries in "Queries to Me" tab');
