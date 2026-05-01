interface UserListProps {
  users: string[];
  currentUser: string;
}

export function UserList({ users, currentUser }: UserListProps) {
  return (
    <div className="w-64 border-l dark:border-gray-700 bg-white dark:bg-gray-800 p-4 hidden md:block">
      <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">
        🟢 В сети ({users.length})
      </h3>
      <div className="space-y-2">
        {users.map((user) => (
          <div key={user} className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>{user} {user === currentUser && '(Вы)'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}