import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as HeaderService from '../../services/headerServices';
import { Link } from 'react-router-dom';
import config from '../../config';

function SearchResult() {
    const [searchParams] = useSearchParams();
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    const keyword = searchParams.get('q');

    useEffect(() => {
        const fetchSearch = async () => {
            setLoading(true);
            if (keyword) {
                const data = await HeaderService.searchPhim(keyword);
                setResults(data?.data || []);
            }
            setLoading(false);
        };
        fetchSearch();
    }, [keyword]);

    return (
        <div className="mt-[77px] p-4 h-[100vh]">
            <h2 className="text-2xl font-semibold mb-4 text-white">
                Kết quả tìm kiếm cho: <span className="text-green-400">"{keyword}"</span>
            </h2>

            {loading ? (
                <p className="text-white">Đang tìm kiếm...</p>
            ) : results.length === 0 ? (
                <p className="text-red-400">Không tìm thấy kết quả nào 😢</p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {results.map((item, index) => (
                        <Link
                            to={config.routes.movie_detail.replace(':slug', item.meta?.slug)}
                            key={index}
                            className="group relative"
                        >
                            <img
                                src={item.movie.thumb_url || item.meta?.thumb_full}
                                alt={item.movie.name}
                                className="rounded w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <p className="mt-2 text-white">{item.movie.name}</p>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SearchResult;
