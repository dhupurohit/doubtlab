import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/config";
import { SUBJECTS } from "../constants/subjects";
import { STATUS } from "../constants/status";

import Container from "../components/layout/Container";
import QuestionForm from "../components/questions/QuestionForm";
import QuestionCard from "../components/questions/QuestionCard";

const Questions = () => {
  const [questions, setQuestions] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredQuestions = questions.filter((q) => {
    const subjectMatch =
      selectedSubject === "All" || q.subject === selectedSubject;

    const statusMatch = selectedStatus === "All" || q.status === selectedStatus;

    return subjectMatch && statusMatch;
  });

  useEffect(() => {
    const q = query(collection(db, "questions"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setQuestions(data);
    });

    return () => unsubscribe(); // cleanup
  }, []);

  return (
    <section className="py-16 sm:py-20">
      <Container>
        {/* Form Section */}
        <div className="mb-12">
          <QuestionForm />
        </div>

        {/* Divider */}
        <div className="border-t border-(--color-border) mb-8"></div>

        <div className="flex flex-wrap gap-3 mb-6">
          {/* Subject Filter */}
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 text-sm border border-(--color-border) rounded-lg focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
          >
            <option value="All">All Subjects</option>
            {SUBJECTS.map((sub, i) => (
              <option key={i} value={sub}>
                {sub}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 text-sm border border-(--color-border) rounded-lg focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
          >
            <option value="All">All Status</option>
            {Object.values(STATUS).map((status, i) => (
              <option key={i} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* List Section */}
        <div className="bg-white p-6 rounded-xl border border-(--color-border)">
          <h2 className="text-xl font-semibold tracking-tight mb-3">
            All Questions
          </h2>

          {filteredQuestions.length === 0 ? (
            <p className="text-sm text-gray-500">
              No matching questions found.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredQuestions.map((q) => (
                <QuestionCard key={q.id} data={q} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default Questions;
