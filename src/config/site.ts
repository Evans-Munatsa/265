// Everything you might want to change lives here.
export const site = {
  name: "265Studios",
  url: "https://265studios.co.za",
  tagline: "Custom software, built properly.",
  location: "Cape Town, South Africa",
  email: "evans.m@265studios.co.za",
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

export const mailto = (subject: string, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
