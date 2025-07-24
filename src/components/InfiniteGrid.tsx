import { ComponentType, useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { PaginatedGenericList } from "@/types/utils";
import Spinner from "@/components/Spinner";

interface InfiniteGridProps<T extends { id: string | number }> {
  initialData: PaginatedGenericList<T>;
  getItems: (page: number) => Promise<{ results: T[]; total_pages: number }>;
  CardComponent: ComponentType<{ item: T }>;
}

const InfiniteGrid = <T extends { id: string | number }>({
  initialData,
  getItems,
  CardComponent,
}: InfiniteGridProps<T>) => {
  const pageRef = useRef(initialData.page);
  const loadingRef = useRef(false);
  const [items, setItems] = useState<T[]>(initialData.results);
  const { ref, inView } = useInView();

  useEffect(() => {
    setItems(initialData.results);
    pageRef.current = initialData.page;
  }, [initialData]);

  useEffect(() => {
    async function loadMore() {
      if (loadingRef.current) return;
      loadingRef.current = true;

      const nextPage = pageRef.current + 1;
      const response = await getItems(nextPage);

      setItems((prev) => {
        const newItems = response.results.filter(
          (item) => !prev.some((prevItem) => prevItem.id === item.id)
        );
        return [...prev, ...newItems];
      });

      pageRef.current = nextPage;
      loadingRef.current = false;
    }

    if (inView && pageRef.current < initialData.total_pages) {
      loadMore();
    }
  }, [getItems, inView, initialData.total_pages]);

  return (
    <>
      {items.length === 0 ? (
        <p>No items were found that match your query.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((item) => (
            <CardComponent key={item.id} item={item} />
          ))}
          {pageRef.current !== initialData.total_pages && (
            <div className="col-span-full flex items-center justify-center">
              <Spinner ref={ref} />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default InfiniteGrid;
