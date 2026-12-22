// Everything you might want to change lives here.
export const site = {
  name: "265Studios",
  url: "https://265studios.co.za",
  tagline: "Custom apps, websites & AI-powered software",
  // Launch date for the countdown (South African time, UTC+2)
  launchDate: "2027-01-01T00:00:00+02:00",
  location: "Cape Town, South Africa",
  // All enquiries (clients, investors, partners) go here
  email: "evans.m@265studios.co.za",
  investorEmail: "evans.m@265studios.co.za",
  founder: {
    name: "Evans Munatsa",
    role: "Founder & Lead Engineer",
    linkedin: "https://linkedin.com/in/evans-munatsa-241ba8ba",
  },
  socials: {
    linkedin: "https://linkedin.com/in/evans-munatsa-241ba8ba",
    github: "https://github.com/Evans-Munatsa",
  },
};

export const investorMailto = `mailto:${site.investorEmail}?subject=${encodeURIComponent(
  "Investor enquiry: 265Studios"
)}&body=${encodeURIComponent(
  "Hi Evans,\n\nI'd like to learn more about 265Studios and receive your pitch deck.\n\nName:\nCompany / fund:\n\nThanks,"
)}`;
