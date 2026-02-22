import Providers from "../provider";
import "../globals.css";

export default function AuthLayout({ children }) {
  return (
    <Providers>
      <div className="auth-wrapper bg-[#0A0E1A]">{children}</div>
    </Providers>
  );
}
