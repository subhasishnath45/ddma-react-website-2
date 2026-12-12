import { Carousel, Container } from "react-bootstrap";

const slides = [
  {
    id: "skills",
    className: "carousel-slide carousel-slide--skills",
    title: "Skills that stack, week by week",
    text: "Each course is split into small projects so you always know what to practise next.",
  },
  {
    id: "mentors",
    className: "carousel-slide carousel-slide--mentors",
    title: "Mentors who review real work",
    text: "Instructors comment on your pages, queries, and portfolio stories — not only quiz scores.",
  },
  {
    id: "career",
    className: "carousel-slide carousel-slide--career",
    title: "A portfolio you can talk through",
    text: "Finish with artefacts you can show in an interview: a site, a dashboard, or a case study.",
  },
];

function HomeCarousel() {
  return (
    <section className="py-12" aria-labelledby="home-carousel-heading">
      <Container>
        <h2 id="home-carousel-heading" className="mb-4 font-heading text-2xl font-semibold">
          How learning looks at LuminaLearn
        </h2>
        <Carousel className="home-carousel overflow-hidden rounded-xl" interval={6000}>
          {slides.map((slide) => (
            <Carousel.Item key={slide.id}>
              <div className={`${slide.className} px-12 py-16 md:px-20`}>
                <h3 className="font-heading text-2xl font-semibold text-white">{slide.title}</h3>
                <p className="mb-0 mt-3 max-w-xl text-slate-100">{slide.text}</p>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}

export default HomeCarousel;
