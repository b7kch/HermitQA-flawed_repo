// INTENTIONAL FLAW #1: hardcoded (fake) API key in source
const API_KEY = 'sk-mock-notes-0123456789abcdef';

// INTENTIONAL FALSE ALARM: eval() on a constant. Pattern rules flag it; a human
// reviewer sees it is safe. HermitQA should label it "Pattern match", not "Verified".
const DEFAULT_TAGS = eval('["general","study","ideas"]');

module.exports = { API_KEY, DEFAULT_TAGS };
