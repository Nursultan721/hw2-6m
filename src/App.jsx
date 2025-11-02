import React from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function Posts() {
  // Получаем данные с помощью React Query
  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
      return response.data;
    },
  });

  if (isLoading) return <p>Загрузка...</p>;
  if (isError) return <p>Ошибка при загрузке данных!</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Список постов</h1>
      <ul className="space-y-3">
        {data.map((post) => (
          <li key={post.id} className="border p-3 rounded-lg shadow">
            <h2 className="font-semibold">{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;

