import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { MediaResult } from "../types/media";




interface SearchResultContextValue {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  searchData: MediaResult[] | null;
  setSearchData: Dispatch<SetStateAction<MediaResult[] | null>>;
}

const defaultSearchContext: SearchResultContextValue = {
  searchText: "",
  setSearchText: () => {},
  searchData: null,
  setSearchData: () => {},
};

export const SearchResultContext = createContext<SearchResultContextValue>(
  defaultSearchContext
)

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [searchText, setSearchText] = useState("");
  const [searchData, setSearchData] = useState<MediaResult[] | null>(null);

  const value = { searchText, searchData, setSearchText, setSearchData };
    return (
        <SearchResultContext.Provider value={value}>
            {children}
        </SearchResultContext.Provider>
    )

}