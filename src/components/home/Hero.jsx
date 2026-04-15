import Container from "../layout/Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="py-16 sm:py-20 bg-linear-to-b from-white to-(--color-bg)">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-6">

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-semibold leading-tight">
            Ask Your BCA Doubts.
            <br />
            <span className="text-(--color-primary)">
              Get Answers Daily.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-gray-600 text-sm sm:text-base">
            A free platform where your academic doubts are solved in structured
            daily sessions — not random answers, but real explanations you can understand.
          </p>

          {/* CTA */}
          <div className="pt-4">
            <Link to="/questions">
              <Button>
                Ask Your Question
              </Button>
            </Link>
          </div>

          {/* Trust Hint */}
          <p className="text-xs text-gray-500 pt-2">
            No login required • Free for all BCA students
          </p>

        </div>
      </Container>
    </section>
  );
};

export default Hero;