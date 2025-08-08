// Internal Components
import { Header } from "@/components/Header";
import { PomodoroTimer } from "@/components/PomodoroTimer";

function App() {
  return (
    <>
      <Header />
      <div className="flex items-center justify-center flex-col min-h-screen bg-gray-50 py-8">
        <PomodoroTimer />
      </div>
    </>
  );
}

export default App;
