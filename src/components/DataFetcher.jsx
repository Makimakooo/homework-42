import React, { useState, useEffect } from "react";
import axios from "axios";
import "./DataFetcher.css";

export default function DataFetcher() {
  const [data, setData] = useState(null);      // збереження отриманих даних
  const [loading, setLoading] = useState(true); // стан завантаження
  const [error, setError] = useState(null);     // обробка помилки

  useEffect(() => {
    // асинхронна функція для запиту
    const fetchData = async () => {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        setData(response.data);
      } catch (err) {
        setError("Помилка при завантаженні даних 😢");
      } finally {
        setLoading(false);
      }
    };

    fetchData(); // викликаємо одразу після монтування
  }, []);

  // --- Рендер залежно від стану ---
  if (loading) return <p className="loading">⏳ Завантаження даних...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="data-container">
      <h2>📋 Список користувачів</h2>
      <ul>
        {data.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}