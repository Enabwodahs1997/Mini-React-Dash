import React from "react";

const people = [
    {name: 'Sara',
    age: 30,
    job: 'developer',
    address: {
        city: 'New York',
        zip: '10001'
    }},
    {name: 'John',
    age: 25,
    job: 'designer',
    address: {
        city: 'Los Angeles',
        zip: '90001'
    }},
    {name: 'Emily',
    age: 28,
    job: 'manager',
    address: {
        city: 'Chicago',
        zip: '60601'
    }},
    {name: 'Michael',
    age: 35,
    job: 'analyst',
    address: {
    city: 'Houston',
    zip: '77001'
    }},
    {name: 'Jessica',
    age: 32,
    job: 'consultant',
    address: {
        city: 'Miami',
        zip: '33101'
    }},
    {name: 'David',
    age: 27,
    job: 'developer',
    address: {
        city: 'Seattle',
        zip: '98101'}
    },
    {name: 'Laura',
    age: 29,
    job: 'designer',
    address: {
        city: 'Boston',
        zip: '02101'
    }},
    {name: 'James',
    age: 31,
    job: 'manager',
    address: {
        city: 'Denver',
        zip: '80201'
    }},
    {name: 'Megan',
    age: 26,
    job: 'analyst',
    address: {
        city: 'Atlanta',
        zip: '30301'
    }},
    {name: 'Robert',
    age: 33,
    job: 'consultant',
    address: {
        city: 'San Francisco',
        zip: '94101'
    }},
    {name: 'Amy',
    age: 24,
    job: 'developer',
    address: {
        city: 'Portland',
        zip: '97201'
    }}
];

export function Objects({ searchTerm = '', filterProperty = 'name', filterTerm = '' }) {
    const search = searchTerm.trim().toLowerCase();
    const propertyFilter = filterTerm.trim().toLowerCase();

    const filteredPeople = people.filter((person) => {
        const matchesSearch =
            !search ||
            person.name.toLowerCase().includes(search) ||
            person.job.toLowerCase().includes(search) ||
            person.address.city.toLowerCase().includes(search);

        const propertyValue = (() => {
            if (filterProperty === 'name') return person.name;
            if (filterProperty === 'job') return person.job;
            if (filterProperty === 'city') return person.address.city;
            if (filterProperty === 'age') return String(person.age);
            if (filterProperty === 'zip') return person.address.zip;
            return '';
        })().toLowerCase();

        const matchesPropertyFilter = !propertyFilter || propertyValue.includes(propertyFilter);

        return matchesSearch && matchesPropertyFilter;
    });

  return (
    <div className="objects">
        <h2>People Information</h2>
        {filteredPeople.length === 0 ? (
            <p className="empty-state">No matching people found.</p>
        ) : (
        <ul className="people-grid">
            {filteredPeople.map((person, index) => (
                <li key={index} className="person-card">
                    <h3>{person.name}</h3>
                    <p><strong>Age:</strong> {person.age}</p>
                    <p><strong>Job:</strong> {person.job}</p>
                    <p><strong>City:</strong> {person.address.city}</p>
                    <p><strong>Zip:</strong> {person.address.zip}</p>
                </li>
            ))}
        </ul>
        )}
    </div>
  );
}