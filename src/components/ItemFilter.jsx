export function ItemFilter({
    filterProperty,
    onFilterPropertyChange,
    filterTerm,
    onFilterTermChange,
}) {
    const handleInputChange = (event) => {
        onFilterTermChange(event.target.value);
    };

    const handlePropertyChange = (event) => {
        onFilterPropertyChange(event.target.value);
    };

    return (
        <div className="item-filter control-card">
            <label htmlFor="property-filter">Field filter</label>
            <div className="filter-row">
                <select id="property-filter" value={filterProperty} onChange={handlePropertyChange}>
                    <option value="name">Name</option>
                    <option value="job">Job</option>
                    <option value="city">City</option>
                    <option value="age">Age</option>
                    <option value="zip">Zip</option>
                </select>
                <input
                    type="text"
                    placeholder={`Filter by ${filterProperty}...`}
                    value={filterTerm}
                    onChange={handleInputChange}
                />
            </div>
            <button className="clear-btn" onClick={() => onFilterTermChange('')}>Clear Filter</button>
        </div>
    );
}