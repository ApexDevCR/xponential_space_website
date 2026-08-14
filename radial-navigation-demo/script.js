// Replace only this object when your real content is ready.
const radialContent = {
  who: {
    eyebrow: "WHO WE ARE",
    heading: "Built around clarity, expertise and partnership.",
    description:
      "Placeholder content for the “Who We Are” section. Replace this copy with your final brand story, team positioning or company introduction.",
  },
  what: {
    eyebrow: "WHAT WE DO",
    heading: "We turn complex challenges into focused action.",
    description:
      "Placeholder content for the “What We Do” section. Use this area for your services, capabilities, solutions or strategic offering.",
  },
  create: {
    eyebrow: "HOW WE CREATE VALUE",
    heading: "Value is created through insight, design and measurable outcomes.",
    description:
      "Placeholder content for the value-creation section. Replace it with the principles, methods or differentiators that explain how you create impact.",
  },
  deliver: {
    eyebrow: "HOW WE DELIVER VALUE",
    heading: "A disciplined delivery model keeps strategy connected to execution.",
    description:
      "Placeholder content for the delivery section. This can later describe your process, operating model, implementation approach or client journey.",
  },
};

const panel = document.querySelector("#contentPanel");
const eyebrow = document.querySelector("#contentEyebrow");
const heading = document.querySelector("#contentHeading");
const description = document.querySelector("#contentDescription");

let activeKey = "who";
let transitionTimer;

function updateContent(key) {
  if (!radialContent[key] || key === activeKey) return;

  activeKey = key;
  window.clearTimeout(transitionTimer);
  panel.classList.remove("is-visible");

  transitionTimer = window.setTimeout(() => {
    const content = radialContent[key];
    eyebrow.textContent = content.eyebrow;
    heading.textContent = content.heading;
    description.textContent = content.description;

    requestAnimationFrame(() => {
      panel.classList.add("is-visible");
    });
  }, 180);
}

window.addEventListener("message", (event) => {
  const message = event.data;

  if (
    !message ||
    message.type !== "radial-nav-change" ||
    typeof message.key !== "string"
  ) {
    return;
  }

  updateContent(message.key);
});
