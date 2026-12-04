
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";

import { subjectAdded } from "../../features/subjects/subjectsSlice";

function SubjectList({ selectedSubject, onSelectSubject }) {
  const dispatch = useDispatch();

  const subjects = useSelector(
    (state) => state.subjects.items
  );

  const [subjectName, setSubjectName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const name = subjectName.trim();

    if (!name) return;

    const alreadyExists = subjects.some(
      (subject) => subject.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      alert("This subject already exists.");
      return;
    }

    dispatch(subjectAdded(name));
    setSubjectName("");
  }

  return (
    <section className="subjects-section">
      <h2>My Subjects</h2>

      <button
        className={!selectedSubject ? "subject-button active" : "subject-button"}
        onClick={() => onSelectSubject(null)}
      >
        All Subjects
      </button>

      {subjects.map((subject) => (
        <button
          key={subject.id}
          className={
            selectedSubject === subject.id
              ? "subject-button active"
              : "subject-button"
          }
          onClick={() => onSelectSubject(subject.id)}
        >
          {subject.name}
        </button>
      ))}

      <form onSubmit={handleSubmit} className="subject-form">
        <input
          type="text"
          placeholder="New subject"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
        />

        <button type="submit" aria-label="Add subject">
          <Plus size={18} />
        </button>
      </form>
    </section>
  );
}

export default SubjectList;