// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  loadCompetitors();
  updateApiKeyStatus();
  renderCards();

  // Anthropic key input events
  const apiKeyInput = document.getElementById('apiKeyInput');
  if (apiKeyInput) {
    if (getApiKey()) {
      apiKeyInput.placeholder = 'Key saved ✓ (paste to replace)';
    }
    apiKeyInput.addEventListener('keydown', handleApiKeyInput);
    apiKeyInput.addEventListener('blur', handleApiKeyInput);
  }

  // Logo.dev token input events
  const logoTokenInput = document.getElementById('logoTokenInput');
  if (logoTokenInput) {
    if (getLogoToken()) {
      logoTokenInput.placeholder = 'Token saved ✓ (paste to replace)';
    }
    logoTokenInput.addEventListener('keydown', handleLogoTokenInput);
    logoTokenInput.addEventListener('blur', handleLogoTokenInput);
  }

  // Competitor input: enter key
  const competitorInput = document.getElementById('competitorInput');
  if (competitorInput) {
    competitorInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') generateCompetitor();
    });
  }
});
