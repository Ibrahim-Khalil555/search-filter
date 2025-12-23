interface SearchProps {
  searchText: string;
  setSearchText: (pera: string) => void;
}

const Search = ({ searchText, setSearchText }: SearchProps) => {
  return (
    <>
      <input
        type="text"
        placeholder="Search product..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />
    </>
  );
};

export default Search;
