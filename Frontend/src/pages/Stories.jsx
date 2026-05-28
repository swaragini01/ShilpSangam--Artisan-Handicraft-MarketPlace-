import { stories } from "../data/artisanData.js";

export default function Stories() {
  return (
    <section className="section stories-page">
      <div className="section-heading">
        <span className="eyebrow">Artisan Stories</span>
        <h1>Real journeys told like an artisan is speaking to you</h1>
        <p>These stories focus on how each maker began, what keeps them connected to the craft, and why handmade work still matters.</p>
      </div>
      <div className="story-list">
        {stories.map((story) => (
          <article className="story-feature" key={story.title}>
            <img src={story.image} alt={story.artisan} onError={(event) => { event.currentTarget.src = "/logo.jpeg"; }} />
            <div>
              <span className="eyebrow">{story.craft}</span>
              <h2>{story.artisan}</h2>
              <p className="story-meta">{story.location} - {story.experience}</p>
              <p>{story.full}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
