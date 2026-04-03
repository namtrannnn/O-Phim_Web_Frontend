import { useState, useEffect } from 'react';
import * as HeaderService from '../../../services/headerServices';
import { FaPlay } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import config from '../../../config';
function PhimQuocGia() {
    const { slug } = useParams();
    const [data, setData] = useState([]);
    useEffect(() => {
        const fetch = async () => {
            const res = await HeaderService.getPhimQuocGia(slug);
            setData(res);
        };
        fetch();
    }, [slug]);
    // console.log('phim quoc gia', data);
    return (
        <div className="mt-[77px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-2 min-h-screen">
                {data?.map((item, index) => (
                    <div className="relative group" key={index}>
                        <div className="relative group-hover:scale-95 transition-transform duration-300">
                            <img
                                src={item.meta.thumb_full}
                                alt={item.meta.name}
                                className="w-full transition-all object-cover cursor-pointer rounded-sm"
                                style={{
                                    filter: 'none',
                                    opacity: '1',
                                    transition: 'filter 0.5s ease-out, opacity: 0.5s ease-out',
                                    height: '400px',
                                }}
                            />
                            <Link
                                to={config.routes.movie_detail.replace(':slug', item.meta?.slug)}
                                className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center
                                      opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            >
                                <FaPlay className="text-4xl text-green-400" />
                            </Link>
                        </div>
                        <div className="text-[18px]">{item.meta.name}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PhimQuocGia;
