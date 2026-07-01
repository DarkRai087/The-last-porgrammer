const courses = [
  {
    id: 1,
    nation: "water",
    symbol: "\u6c34",
    title: "Course Name Here",
    tag: "Water Tribe",
    image: "", // add image URL later
  },
  {
    id: 2,
    nation: "earth",
    symbol: "\u571f",
    title: "Course Name Here",
    tag: "Earth Kingdom",
    image: "",
  },
  {
    id: 3,
    nation: "fire",
    symbol: "\u706b",
    title: "Course Name Here",
    tag: "Fire Nation",
    image: "",
  },
  {
    id: 4,
    nation: "air",
    symbol: "\u6c14",
    title: "Course Name Here",
    tag: "Air Nomads",
    image: "",
  },
  {
    id: 5,
    nation: "avatar",
    symbol: "\u2b1c",
    title: "Course Name Here",
    tag: "The Avatar",
    image: "",
  },
];

export default function Home() {
  return (
    <main className="page">
      <div className="bg-glow" aria-hidden="true" />

      <header className="hero">
        <p className="eyebrow">// THE LAST PROGRAMMER</p>
        <h1 className="title">
          MASTER THE <span className="title-accent">FOUR ELEMENTS</span> OF CODE
        </h1>
        <p className="subtitle">
          Long ago, the four coding nations lived in harmony. Choose your path,
          young bender, and begin your training.
        </p>
      </header>

      <section className="courses" aria-label="Courses">
        {courses.map((course) => (
          <article
            key={course.id}
            className={`card card--${course.nation}`}
          >
            <div className="card-media">
              {course.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={course.image}
                  alt={course.title}
                  className="card-image"
                />
              ) : (
                <div className="card-placeholder">
                  <span className="card-symbol">{course.symbol}</span>
                  <span className="card-placeholder-text">IMAGE</span>
                </div>
              )}
            </div>

            <div className="card-body">
              <span className="card-tag">{course.tag}</span>
              <h2 className="card-title">{course.title}</h2>
              <button className="card-btn" type="button">
                START TRAINING
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
