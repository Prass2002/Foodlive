"use client";
import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategorySection from "./components/CategorySection";
import RestaurantCard from "./components/RestaurantCard";
import restaurants from "./Data/restaurants";

export default function Home() {
  const [search, setSearch] = useState("");
  const filteredRestaurants = restaurants.filter(
  (restaurant) =>
    restaurant.name
      .toLowerCase()
      .includes(search.toLowerCase())
);
  return (
    <div className="bg-gray-50 min-h-screen">

      <Header />

      <main className="max-w-7xl mx-auto px-6">

        <section className="py-16">

  <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-10 text-white">

    <h1 className="text-5xl font-bold">
      Discover Food Near You
    </h1>

    <p className="mt-3 text-lg">
      Live menus • Real-time availability • Instant booking
    </p>
    <p className="text-black font-bold">
  Results Found: {filteredRestaurants.length}
</p>

  </div>

  <SearchBar search={search}
  setSearch={setSearch}
  />

</section>

        <CategorySection />

        <section className="mt-14">
          <h2 className="text-3xl font-bold mb-8">
            Nearby Restaurants
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRestaurants.map((restaurant) => (
  <RestaurantCard
    key={restaurant.id}
    restaurant={restaurant}
  />
))}
          </div>
        </section>

      </main>

    </div>
  );
}