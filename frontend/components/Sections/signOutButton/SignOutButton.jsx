import { useRouter } from "next/navigation";
import { useEffect } from "react";
const SignOutButton = () => {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.replace("/login");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/login");
  };

  return (
    <div>
      <header className="flex justify-between items-center p-4 border-b">
        <h1 className="font-bold">The Tool Hub</h1>

        <button
          onClick={handleLogout}
          className="text-sm text-red-600 hover:underline"
        >
          Sign out
        </button>
      </header>
    </div>
  );
};

export default SignOutButton;
