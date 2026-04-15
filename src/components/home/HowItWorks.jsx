import Container from "../layout/Container";
import Card from "../ui/Card";

const steps = [
  {
    title: "Submit your question",
    description:
      "Ask any BCA-related doubt — theory or practical — using a simple form.",
  },
  {
    title: "Get selected for session",
    description:
      "Important and commonly asked questions are picked for daily sessions.",
  },
  {
    title: "Watch answer live or later",
    description:
      "Join the live session or watch the recorded explanation anytime.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 sm:py-20 border-b border-(--color-border) bg-white">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            How It Works
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            A simple and structured way to get your doubts solved — daily.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={index} className="text-center space-y-3">

              {/* Step Number */}
              <div className="text-(--color-primary) font-semibold text-lg">
                {index + 1}
              </div>

              {/* Title */}
              <h3 className="font-medium text-base">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600">
                {step.description}
              </p>

            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HowItWorks;