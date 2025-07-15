import { ReactNode } from "react";

const MoviesLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="min-h-screen">
      <section className="max-w-6xl mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Discover Movies</h1>
        {children}
      </section>
    </main>
  );
};

export default MoviesLayout;
