import { CiSearch } from 'react-icons/ci';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Search() {
    const [toggle, setToggle] = useState(false);
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = () => {
        if (!query.trim()) return;
        navigate(`/tim-kiem?q=${encodeURIComponent(query.trim())}`);
    };

    return (
        <div className="flex items-center gap-2">
            <div className={`transition-all duration-700 overflow-hidden ${toggle ? 'w-52' : 'w-0'}`}>
                <input
                    type="text"
                    placeholder="Nhập từ khóa..."
                    className="px-2 py-1.5 rounded outline-none bg-bg-search text-white w-full"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSearch();
                    }}
                />
            </div>

            <div
                onClick={() => {
                    if (!toggle) setToggle(true);
                    else if (query.trim()) handleSearch();
                }}
                className="text-white text-2xl cursor-pointer"
            >
                <CiSearch />
            </div>
        </div>
    );
}

export default Search;
