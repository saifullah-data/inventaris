import { useEffect, useState } from "react";

interface Student {
  id: number;
  name: string;
  idkelas: string;
}

function App() {
//   const [students, setStudents] = useState<Student[]>([]);
    const [students, setStudents]= useState<Student[]>([]);

  useEffect(() => {
    fetch("http://localhost:8000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error fetching students:", err));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Daftar Siswa</h1>
      <ul>


        {students.map((s) => (
          <li key={s.id}>
            {s.name} (Kelas ID: {s.idkelas})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
