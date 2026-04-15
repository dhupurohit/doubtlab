import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  limit,
} from "firebase/firestore";
import { db } from "../../firebase/config";

import Container from "../layout/Container";
import Card from "../ui/Card";
import { Link } from "react-router-dom";

const SampleQuestions = () => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "questions"),
      orderBy("createdAt", "desc"),
      limit(4),
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setQuestions(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container>
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Recent Questions
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            See what other students are asking.
          </p>
        </div>

        {/* Content */}
        {questions.length === 0 ? (
          <p className="text-center text-sm text-gray-500">No questions yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {questions.map((q) => (
              <Card key={q.id} className="text-sm text-gray-700">
                {q.question}
              </Card>
            ))}
          </div>
        )}

        {/* View All CTA */}
        <div className="text-center mt-8">
          <Link
            to="/questions"
            className="text-sm text-(--color-primary) hover:underline"
          >
            View all questions →
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default SampleQuestions;
