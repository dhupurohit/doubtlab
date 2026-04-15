import { useState } from "react";
import Container from "../layout/Container";
import Button from "../ui/Button";
import { SUBJECTS } from "../../constants/subjects";
import { STATUS } from "../../constants/status";
import Card from "../ui/Card";

import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";

const QuestionForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    subject: SUBJECTS[0],
    question: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const clearMessageAfterDelay = () => {
    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset message before new submit
    setMessage(null);

    if (!formData.question.trim()) {
      setMessage({ type: "error", text: "Please enter your question" });
      clearMessageAfterDelay();
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "questions"), {
        name: formData.name || "Anonymous",
        subject: formData.subject,
        question: formData.question,
        status: STATUS.PENDING,
        createdAt: serverTimestamp(),
        scheduledTime: null,
        sessionLink: null,
        youtubeLink: null,
      });

      setMessage({
        type: "success",
        text: "Question submitted successfully!",
      });

      setFormData({
        name: "",
        subject: SUBJECTS[0],
        question: "",
      });

      clearMessageAfterDelay();

    } catch (error) {
      console.error(error);

      setMessage({
        type: "error",
        text: "Something went wrong. Try again.",
      });

      clearMessageAfterDelay();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-12">
      <Container>
        <div className="max-w-xl mx-auto">
          <Card className="space-y-6" hover={false}>
            
            <h2 className="text-2xl font-semibold text-center">
              Submit Your Doubt
            </h2>

            {/* Message */}
            {message && (
              <div
                className={`text-sm px-3 py-2 rounded-lg transition-all duration-200 ${
                  message.type === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="text-sm text-gray-600">
                  Name (optional)
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2 border border-(--color-border) rounded-lg focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:border-(--color-primary) transition"
                  placeholder="Your name"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="text-sm text-gray-600">
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2 border border-(--color-border) rounded-lg focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:border-(--color-primary) transition"
                >
                  {SUBJECTS.map((sub, index) => (
                    <option key={index} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>

              {/* Question */}
              <div>
                <label className="text-sm text-gray-600">
                  Your Question
                </label>
                <textarea
                  name="question"
                  value={formData.question}
                  onChange={handleChange}
                  rows="4"
                  className="w-full mt-1 px-3 py-2 border border-(--color-border) rounded-lg focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:border-(--color-primary) transition"
                  placeholder="Write your doubt clearly..."
                />
              </div>

              {/* Submit */}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Submitting..." : "Submit Question"}
              </Button>

            </form>
          </Card>
        </div>
      </Container>
    </section>
  );
};

export default QuestionForm;