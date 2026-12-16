const services = {
  motion: {
    title: "Motion Graphics",
    icon: "✳",
    description:
      "I bring ideas to life with animation, kinetic typography, and visual effects. Motion graphics can make a message more engaging and help your content stand out.",
    includes: [
      "Animated titles, logo reveals, and typography",
      "Short motion content for social media and campaigns",
      "Visual effects and transitions tailored to your style",
    ],
  },
  video: {
    title: "Video Editing",
    icon: "▷",
    description:
      "I shape raw footage into clear, engaging videos with thoughtful pacing, transitions, and sound. Each edit is tailored to its audience and platform.",
    includes: [
      "Editing for reels, promotional videos, and ads",
      "Pacing, transitions, and basic color adjustments",
      "Music and sound edits to support the story",
    ],
  },
  "graphic-design": {
    title: "Graphic Design",
    icon: "◇",
    description:
      "I create visual materials that help brands communicate consistently, from everyday social content to campaign graphics and promotional designs.",
    includes: [
      "Social media posts and campaign creatives",
      "Promotional graphics for digital platforms",
      "Visual assets aligned with your brand style",
    ],
  },
  "ui-ux": {
    title: "UI/UX Design",
    icon: "⌘",
    description:
      "I design clear digital experiences by considering how people move through a product, organizing content, and shaping intuitive screens.",
    includes: [
      "User flows and wireframes",
      "Interface layouts for web and mobile",
      "Consistent components and visual styling",
    ],
  },
  "website-design": {
    title: "Website Design",
    icon: "▱",
    description:
      "I design modern, responsive websites that introduce your brand and make important information easy to find on desktop and mobile screens.",
    includes: [
      "Page layouts structured around your content",
      "Responsive designs for desktop, tablet, and mobile",
      "Clear calls to action and visual hierarchy",
    ],
  },
  "digital-ads": {
    title: "Digital Ads",
    icon: "↗",
    description:
      "I help plan and create digital advertising campaigns for platforms such as Meta and Google, with a focus on reaching the right audience and improving results.",
    includes: [
      "Campaign planning and audience targeting",
      "Ad creative and campaign setup",
      "Performance review and optimization",
    ],
  },
  "social-media": {
    title: "Social Media Management",
    icon: "◎",
    description:
      "I help keep your social channels active and consistent through practical content planning, publishing, and creative support.",
    includes: [
      "Content planning and posting schedules",
      "Social post and story creative",
      "Consistent profile presentation and publishing",
    ],
  },
};

const requestedService = new URLSearchParams(window.location.search).get(
  "service"
);
const service = services[requestedService];
const content = document.querySelector("#service-content");
const errorMessage = document.querySelector("#service-error");

document.querySelector("#year").textContent = new Date().getFullYear();

if (!service) {
  errorMessage.hidden = false;
  document.title = "Service Not Found — Paras";
} else {
  document.querySelector("#service-icon").textContent = service.icon;
  document.querySelector("#service-title").textContent = service.title;
  document.querySelector("#service-description").textContent =
    service.description;

  const deliverables = document.querySelector("#service-deliverables");
  service.includes.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    deliverables.append(listItem);
  });

  content.hidden = false;
  document.title = `${service.title} — Paras`;
}
