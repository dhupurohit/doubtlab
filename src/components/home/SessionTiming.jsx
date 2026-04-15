import Container from "../layout/Container";
import Card from "../ui/Card";

const sessions = [
  {
    title: "Theory Subjects",
    time: "6:00 PM – 7:00 PM",
    description:
      "Concept-based subjects explained clearly with structured understanding.",
  },
  {
    title: "Practical Subjects",
    time: "7:00 PM – 8:00 PM",
    description:
      "Coding, programs, and problem-solving with step-by-step guidance.",
  },
];

const SessionTiming = () => {
  return (
    <section className="py-16 sm:py-20 border-b border-(--color-border)">
      <Container>

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Daily Session Timing
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Fixed daily sessions to maintain consistency and better learning.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {sessions.map((session, index) => (
            <Card key={index} className="space-y-3" hover={false}>

              {/* Title */}
              <h3 className="font-medium text-base">
                {session.title}
              </h3>

              {/* Time */}
              <p className="text-(--color-primary) font-semibold">
                {session.time}
              </p>

              {/* Description */}
              <p className="text-sm text-gray-600">
                {session.description}
              </p>

            </Card>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default SessionTiming;