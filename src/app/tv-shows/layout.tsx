import { ReactNode } from "react";

const TVShowsLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="min-h-screen">
      <section className="max-w-6xl mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Discover Tv Shows</h1>
        {children}
      </section>
    </main>
  );
};

export default TVShowsLayout;
