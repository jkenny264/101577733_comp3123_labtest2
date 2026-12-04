import WeatherDisplay from "@/components/WeatherDisplay";

export default function UsersPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">
          Current Weather

        </h1>


        {/* <p className="mt-2 text-gray-500">
          Test
        </p> */}
      </header>

      <WeatherDisplay />
    </main>
  );
}
