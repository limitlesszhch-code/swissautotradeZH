import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState("home");
  const [car, setCar] = useState({ brand: "", mileage: "", year: "" });
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Menu */}
      <div className="absolute top-4 left-4 z-20">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-gray-800 px-4 py-2 rounded"
        >
          ☰ Menu
        </button>
        {menuOpen && (
          <div className="mt-2 bg-gray-900 shadow-lg rounded-lg p-4 space-y-2 w-48">
            <button
              className="w-full text-left hover:bg-gray-800 p-2 rounded"
              onClick={() => alert("Contact us at info@swissautotrade.ch")}
            >
              Contact
            </button>
            <button
              className="w-full text-left hover:bg-gray-800 p-2 rounded"
              onClick={() => alert("We are located in Zurich, Switzerland.")}
            >
              Location
            </button>
            <button
              className="w-full text-left hover:bg-gray-800 p-2 rounded"
              onClick={() =>
                alert(
                  "SwissAutoTrade connects sellers and dealers with fair valuations and exclusive deals."
                )
              }
            >
              About Us
            </button>
          </div>
        )}
      </div>

      {/* Hero */}
      <header className="w-full text-center py-20">
        <h1 className="text-5xl font-bold mb-4">SwissAutoTrade</h1>
        <p className="text-xl text-gray-400">
          Sell your car fast. Buy exclusive cars with ease.
        </p>
      </header>

      {/* Main Section */}
      <main className="flex flex-col items-center gap-6">
        {step === "home" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-center">
              <h2 className="text-2xl font-semibold mb-4">I'm a Seller</h2>
              <p className="mb-4 text-gray-400">
                Get a fair price estimate for your car within minutes.
              </p>
              <button
                onClick={() => setStep("sell")}
                className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded w-full"
              >
                Sell My Car
              </button>
            </div>

            <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-center">
              <h2 className="text-2xl font-semibold mb-4">I'm a Dealer</h2>
              <p className="mb-4 text-gray-400">
                Access exclusive cars with a monthly membership.
              </p>
              <button
                onClick={() => setStep("dealer")}
                className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded w-full"
              >
                Dealer Login
              </button>
            </div>
          </div>
        )}

        {step === "sell" && (
          <div className="bg-gray-900 p-6 rounded-lg w-full max-w-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Car Valuation</h2>
            <form className="flex flex-col gap-4">
              <input
                className="p-2 rounded bg-gray-800"
                placeholder="Brand (e.g. BMW)"
                value={car.brand}
                onChange={(e) => setCar({ ...car, brand: e.target.value })}
              />
              <input
                className="p-2 rounded bg-gray-800"
                placeholder="Mileage (km)"
                value={car.mileage}
                onChange={(e) => setCar({ ...car, mileage: e.target.value })}
              />
              <input
                className="p-2 rounded bg-gray-800"
                placeholder="Year"
                value={car.year}
                onChange={(e) => setCar({ ...car, year: e.target.value })}
              />
              <button
                onClick={(e) => {
                  e.preventDefault();
                  alert(
                    `Estimated value for ${car.brand} (${car.year}, ${car.mileage} km): CHF ${(10000 + Math.random() * 10000).toFixed(0)}`
                  );
                }}
                className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded"
              >
                Get Estimate
              </button>
              <button
                onClick={() => setStep("home")}
                className="bg-gray-700 px-4 py-2 rounded"
              >
                Back
              </button>
            </form>
          </div>
        )

        {step === "dealer" && (
          <div className="bg-gray-900 p-6 rounded-lg w-full max-w-3xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Dealer Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3].map((id) => (
                <div key={id} className="bg-gray-800 p-4 rounded">
                  <h3 className="text-xl font-semibold mb-2">Car {id}</h3>
                  <p className="text-gray-400 mb-2">Brand: BMW</p>
                  <p className="text-gray-400 mb-2">Year: 2019</p>
                  <p className="text-gray-400 mb-4">Mileage: 45,000 km</p>
                  <button className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded w-full">
                    Place Bid
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep("home")}
              className="bg-gray-700 px-4 py-2 rounded mt-6"
            >
              Back
            </button>
          </div>
        )}
      </main>
    </div>
  );
}