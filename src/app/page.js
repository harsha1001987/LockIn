import Intro from "./components/Intro";
import Login from "./login/page";
import SignUp from "./signup/page";
// Later you might add: import Features from "@/components/Features";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#0B0D0E]">
      <Intro />

      {/* <Features /> */}
      {/* <Footer /> */}
    </main>
  );
}