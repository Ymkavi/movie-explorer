import { PaginatedGenericList } from "@/types/utils";

interface Keyword {
  id: string;
  name: string;
}

export type KeywordList = PaginatedGenericList<Keyword>;

export default Keyword;
