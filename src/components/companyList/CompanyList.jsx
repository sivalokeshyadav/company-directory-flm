import React, { useState, useEffect } from 'react'

const CompanyList = () => {

    const [company, setCompany] = useState([])
    const [filteredCompany, setFilteredCompany] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [searchName, setSearchName] = useState("")
    const [category, setCategory] = useState("All")

    const [sortOrder, setSortOrder] = useState("asc")

    useEffect(() => {
        const fetchCompanies = async () => {
            setLoading(true)
            setError(null)
            try {

                const res = await fetch("/companies.json")
                if (!res.ok) throw new Error("Failed to load data");
                const data = await res.json();
                setCompany(data)
                setFilteredCompany(data)


            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        fetchCompanies()
    }, [])


    const handleCategory = (e) => {
        setCategory(e.target.value)
    }
    useEffect(() => {
        let filtered = company;
        if (searchName.trim()) {
            if (category === "All") {
                filtered = company.filter(comp =>
                    comp.name.toLowerCase().includes(searchName.toLowerCase()) ||
                    comp.industry.toLowerCase().includes(searchName.toLowerCase()) ||
                    comp.location.toLowerCase().includes(searchName.toLowerCase())
                );
            } else if (category === "company") {
                filtered = company.filter(comp => comp.name.toLowerCase().includes(searchName.toLowerCase()));
            } else if (category === "industry") {
                filtered = company.filter(comp => comp.industry.toLowerCase().includes(searchName.toLowerCase()));
            } else if (category === "location") {
                filtered = company.filter(comp => comp.location.toLowerCase().includes(searchName.toLowerCase()));
            }
        }
        filtered = [...filtered].sort((a, b) => {
            const aVal = a.name.toLowerCase();
            const bVal = b.name.toLowerCase();
            if (sortOrder === 'asc') {
                return aVal.localeCompare(bVal);
            } else {
                return bVal.localeCompare(aVal);
            }
        });
        setFilteredCompany(filtered);
    }, [searchName, category, company, sortOrder])



    return (
        <div className="container mx-auto p-4 bg-gray-50 min-h-screen">
            <div className="mb-4 flex gap-4">
                <input type="text" onChange={(e) => setSearchName(e.target.value)} value={searchName} className='border-2 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder="Search..." />
                <select name="companylist" id="companylist" onChange={handleCategory} className='border-2 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'>
                    <option value="All">All</option>
                    <option value="company">Company</option>
                    <option value="industry">Industry</option>
                    <option value="location">Location</option>
                </select>
            </div>
            <div className='flex flex-row justify-between mt-4 bg-white rounded-lg  p-4'>
                <div className="mb-2">
                    <p className="text-gray-600">{filteredCompany.length} of {company.length} companies</p>
                </div>
                <div className='mb-2 bg-gray-100 p-2 rounded flex items-center justify-center gap-4'>
                    <span className="font-bold text-gray-700">Sort Name:</span>
                    <select onChange={(e) => setSortOrder(e.target.value)} value={sortOrder} className="border-2 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>
                </div>
                <hr className="mb-4" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-5">
                {loading && <p className="col-span-full text-center py-8">Loading items...</p>}
                {error && <p className="col-span-full text-center py-8 text-red-500">{error.message}</p>}
                {filteredCompany.length <= 0 ? <p className="col-span-full text-center py-8">No items found</p> : filteredCompany.map((comp) => (
                    <div key={comp.id} className='bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow duration-300' >
                        <h3 className="text-xl font-bold mb-2 text-gray-800">{comp.name}</h3>
                        <div className='flex flex-wrap gap-2 mb-2 text-gray-600'>
                            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">{comp.location}</span>
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">{comp.industry}</span>
                            <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">Size: {comp.size}</span>
                        </div>
                        <a className="text-blue-500 hover:underline text-sm" href={comp.website} target="_blank" rel="noopener noreferrer">{comp.website}</a>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CompanyList