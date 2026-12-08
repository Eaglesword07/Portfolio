import { Link } from "react-router-dom";
import Eyebrow from "../ui/Eyebrow";
import Parallax from "../ui/Parallax";

const stats = [
  { value: "[20]+", label: "Projects" },
  { value: "[10]+", label: "Clients" },
  { value: "[95]%", label: "Retention" },
];

export default function AboutTeaser() {
  return (
    <section className="grid items-center gap-14 px-5 py-20 md:min-h-[min(100vh,820px)] md:grid-cols-2 md:px-16">
      <Parallax className="h-110">
        <img
          src="/images/about/home-about.webp"
          alt="Black-and-white close-up of Douglas Adekanye"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </Parallax>

      <div className="reveal flex flex-col gap-5">
        <Eyebrow>About me</Eyebrow>
        <h2 className="text-[34px]">Software, systems and robots, all designed to work together.</h2>
        <p className="text-base leading-relaxed">
          I'm a software engineer with experience across web development, systems analysis and robotics, 
          completed my master's degree researching autonomous navigation for crop-field robots. 
          I've worked on AI chatbots, backend services and real-time graphics in C++, 
          and I enjoy problems where software meets the real world. 
          I approach each project by analysing the system first and building it in small, reviewable steps.
        </p>

        <div className="my-2 flex gap-10">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-semibold leading-none">{value}</p>
              <p className="mt-1 text-[13px]">{label}</p>
            </div>
          ))}
        </div>

        <Link to="/about" className="self-start border-b-2 border-accent pb-0.75 font-medium">
          More about me →
        </Link>
      </div>
    </section>
  );
}