export default function TaskList({ tasks }) {
  return (
    <div>
      <h2>Mes tâches</h2>
      {tasks.length === 0 ? (
        <p>Aucune tâche pour l’instant.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task._id}>
              <strong>{task.title}</strong> - Deadline :{" "}
              {task.deadline ? new Date(task.deadline).toLocaleDateString() : "Aucune"}
              {" "} - Statut : {task.status || "à faire"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
