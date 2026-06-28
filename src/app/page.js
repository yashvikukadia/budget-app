// import Image from "next/image";
console.log(process.env.GOOGLE_CLIENT_ID);
console.log(process.env.GOOGLE_CLIENT_SECRET);

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h1 className="text-4xl md:text-6xl font-extrabold text-blue-600 mb-6">
        Welcome to Budget App
      </h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
        Take control of your finances. Track your expenses, set budgets, and achieve your financial goals with ease.
      </p>
      <div className="flex gap-4">
        <a href="/register" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300">
          Get Started
        </a>
        <a href="/login" className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300">
          Login
        </a>
      </div>
    </div>
  );
}
