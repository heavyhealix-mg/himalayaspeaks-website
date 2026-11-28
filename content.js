// Keep site copy and featured content here, separate from the page layout.
window.HIMALAYA_CONTENT = {
  featuredStory: {
    title: "The latest from the Peak.",
    image: "assets/scholar-and-cat.jpg",
    imageAlt: "The thoughtful scholar and his black cat",
    summary: "Muscle growth, memorable characters, and a little trouble worth getting into. A featured story will take this spot as the library grows.",
    linkText: "Explore the Story Library",
    link: "#story-placeholders"
  },
  stories: [
    {
      title: "Brokeback Babyface",
      cover: "assets/brokeback-babyface.png",
      alt: "Brokeback Babyface concept cover",
      note: "Wyoming · A mountain of a man · A little country charm",
      status: "work-in-progress"
    },
    {
      title: "Maize Morado",
      cover: "assets/maize-morado.png",
      alt: "Maize Morado concept cover",
      note: "Flash fiction · Purple corn · Fantastical growth",
      status: "work-in-progress"
    },
    {
      title: "Tides of Muscle",
      cover: "assets/tides-of-muscle.png",
      alt: "Tides of Muscle concept cover",
      note: "Outer Banks · Passionflowers · Quinn and the Greek giant",
      status: "work-in-progress"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const content = window.HIMALAYA_CONTENT;
  if (!content) return;
  const featured = content.featuredStory;
  if (featured) {
    const image = document.querySelector("#featured-image");
    const title = document.querySelector("#feature-title");
    const summary = document.querySelector("#feature-summary");
    const link = document.querySelector("#feature-link");
    if (image && featured.image) image.src = featured.image;
    if (image && featured.imageAlt) image.alt = featured.imageAlt;
    if (title && featured.title) title.textContent = featured.title;
    if (summary && featured.summary) summary.textContent = featured.summary;
    if (link) {
      link.href = featured.link || "#stories";
      if (featured.linkText) link.firstChild.textContent = featured.linkText + " ";
    }
  }
  const grid = document.querySelector("#story-grid");
  if (grid && Array.isArray(content.stories)) {
    grid.innerHTML = "";
    content.stories.forEach(story => {
      const article = document.createElement("article");
      article.className = "story-tile";
      const img = document.createElement("img");
      img.src = story.cover;
      img.alt = story.alt || story.title;
      const heading = document.createElement("h3");
      heading.textContent = story.title;
      const note = document.createElement("p");
      note.textContent = story.note || "";
      article.append(img, heading, note);
      grid.append(article);
    });
  }
});
