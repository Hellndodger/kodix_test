
/**
 * placeholderService (compat shim)
 *
 * Thin compatibility wrapper to preserve existing require paths. The actual
 * implementation is located in ./placeholder/placeholderService.js
 */
// Deprecated flat service kept for backward compatibility.
// New implementation lives in ./placeholder/placeholderService.js
module.exports = require("./placeholder/placeholderService");
