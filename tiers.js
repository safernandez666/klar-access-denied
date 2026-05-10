/**
 * Tier configuration for the Klar access-denied page.
 * Update copy here without touching markup.
 */
window.KLAR_TIERS = {
  "1": {
    icon: "🔒",
    title: "Access restricted — critical application",
    subtitle: "This application handles privileged access. Your device doesn't meet the minimum security requirements.",
    causes: [
      "CrowdStrike Falcon not installed or not reporting (sensor dormant)",
      "Operating system out of date",
      "FileVault (disk encryption) not enabled",
      "ZTA score below 80 — your device is flagged as medium/high risk",
      "You're accessing from a personal Mac that isn't corporate-managed",
    ],
    steps: [
      "Verify CrowdStrike Falcon is active: System Settings → Privacy & Security → Full Disk Access — must be enabled",
      "In terminal: <code>sudo /Applications/Falcon.app/Contents/Resources/falconctl stats agent_info</code>",
      "If Falcon doesn't respond or isn't installed, open a ticket in #security-support for a reinstall",
      "Make sure macOS is up to date (System Settings → General → Software Update)",
      "If everything looks fine and you're still blocked, open a ticket in #security-support with the context at the bottom of this page",
    ],
    docUrl: "https://klar.mx",  // TODO: link to internal wiki
  },
  "2": {
    icon: "⚠️",
    title: "Access restricted — sensitive data",
    subtitle: "This application handles sensitive information (HR, Finance, internal systems). Your device doesn't meet the required security baseline.",
    causes: [
      "CrowdStrike Falcon not installed or not reporting recently",
      "ZTA score below 60",
      "Operating system needs an update",
      "Full disk encryption missing",
    ],
    steps: [
      "Check CrowdStrike Falcon: System Settings → Privacy & Security",
      "Apply pending macOS updates",
      "If you need help, message #security-support",
    ],
    docUrl: "https://klar.mx",
  },
  "3": {
    icon: "ℹ️",
    title: "Access restricted",
    subtitle: "Your device needs an active security agent to access corporate resources.",
    causes: [
      "Missing CrowdStrike Falcon security agent",
      "Your device isn't registered in our corporate systems",
    ],
    steps: [
      "If this is your corporate device: message #security-support to reinstall the Falcon agent",
      "If this is a personal device and you need access: request enrollment in #security-support",
    ],
    docUrl: "https://klar.mx",
  },
};

window.KLAR_DEFAULTS = {
  // Deep-link to #security-support. Workspace is `klarmx` (no hyphen).
  // Channel ID C04DXB7LWUD = #security-support — using the archives URL
  // because it's the canonical permalink and opens correctly in both
  // desktop and web clients.
  slackUrl: "https://klarmx.slack.com/archives/C04DXB7LWUD",
  docUrl: "https://klar.mx",                                // TODO: internal wiki
};
