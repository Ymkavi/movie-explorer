import { ReactNode } from "react";
import MovieFilterSidebar from "@/components/movie/filter/MovieFilterSidebar";

const MoviesLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="min-h-screen">
      <section className="max-w-6xl mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Discover Movies</h1>
        <div className="flex flex-col sm:flex-row">
          <MovieFilterSidebar />
          <div className="flex-1 p-4">{children}</div>
        </div>
      </section>
    </main>
  );
};

export default MoviesLayout;
