import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import * as headerService from '../../../../services/headerServices';

function CategoryDropdownCountry() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await headerService.getCategoriesCountry();
            setCategories(res);
        };
        fetch();
    }, []);
    // console.log('topic', categories);

    return (
        <div className="absolute top-full left-0 w-[500px] bg-[#0f172a] text-white shadow-xl rounded-md mt-3 z-50 p-4">
            <div className="grid grid-cols-4 gap-x-6 gap-y-2">
                {categories.map((genre) => (
                    <Link
                        to={`/quoc-gia/${genre.slug}`}
                        key={genre._id || genre.slug}
                        className="hover:text-sky-400 transition-colors duration-200 text-sm"
                    >
                        {genre.name}
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default CategoryDropdownCountry;
