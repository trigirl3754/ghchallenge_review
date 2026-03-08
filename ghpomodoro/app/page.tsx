import Head from "next/head";
import PomodoroTimer from "./components/PomodoroTimer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <Head>
        <title>Pomodoro Timer</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <PomodoroTimer />
    </div>
  );
}
