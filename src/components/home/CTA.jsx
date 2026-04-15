import Container from "../layout/Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="text-center max-w-2xl mx-auto space-y-5">

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Have a doubt right now?
          </h2>

          {/* Subtext */}
          <p className="text-gray-600 text-sm sm:text-base">
            Submit your question and get it explained in upcoming sessions —
            clearly and step-by-step.
          </p>

          {/* Button */}
          <div className="pt-3">
            <Link to="/questions">
              <Button>
                Submit Your Doubt Now
              </Button>
            </Link>
          </div>

          {/* Trust Line */}
          <p className="text-xs text-gray-500">
            Free • No login required • Open for all BCA students
          </p>

        </div>
      </Container>
    </section>
  );
};

export default CTA;