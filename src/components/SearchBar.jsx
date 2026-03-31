export default function SearchBar({ searchTerm, onSearchTermChange }) {
    const handleInputChange = (event) => {
        onSearchTermChange(event.target.value);
    };

    return (
        <div className="search-bar control-card">
            <label htmlFor="global-search">Quick search</label>
            <input
                id="global-search"
                type="text"
                placeholder="Search name, job, or city..."
                value={searchTerm}
                onChange={handleInputChange}
            />
        </div>
    );
}