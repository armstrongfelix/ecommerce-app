import { Link } from "react-router";

function HomePage() {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center w-full p-20">
        <h1 className="text-6xl text-amber-600 font-bold text-center">Welcome to Jumia Click below to see list of products</h1>

        <Link to="/products">
          <button
            className="px-8 py-4  mt-32 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 shadow-md
           text-white font-bold rounded-lg text-3xl"
          >
            See Products List
          </button>
        </Link>
      </div>
    </>
  );
}

export default HomePage;
