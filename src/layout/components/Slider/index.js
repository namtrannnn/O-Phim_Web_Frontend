import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// swiper
import './index.css';
import { FaPlay } from 'react-icons/fa';

import { FreeMode, Navigation, Thumbs, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FaStar } from 'react-icons/fa6';

import * as homeService from '../../../services/homeServices';
import config from '../../../config';

function SliderHome() {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await homeService.getMovies();
            setData(res.items);
        };
        fetch();
    }, []);

    // console.log('data-1', data);

    const handleSeeNow = async (slug) => {
        console.log(slug);
        // await homeService.getDetailMovie(slug);
        // console.log(res);
    };
    // console.log('data', data);

    return (
        <>
            <Swiper
                style={{
                    '--swiper-navigation-color': '#fff',
                    '--swiper-pagination-color': '#fff',
                }}
                spaceBetween={10}
                navigation={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[FreeMode, Navigation, Thumbs, Autoplay]}
                className="mySwiper2"
            >
                {data &&
                    data.map((movie, index) => (
                        <SwiperSlide key={index}>
                            <div className="relative w-full h-[80vh]">
                                {/* {console.log('movie', movie.meta.poster_full)} */}
                                <img
                                    src={movie.meta.poster_full}
                                    alt={movie.meta.name}
                                    className="w-[100%] h-[100%] object-cover"
                                />

                                <div
                                    className="absolute bottom-0 left-0 w-[600px] h-[100vh] z-10"
                                    style={{
                                        background: `linear-gradient(to right,
                                          rgba(0,0,0,0.7) 0%,
                                          rgba(0,0,0,0.4) 50%,
                                          rgba(0,0,0,0.3) 60%,
                                          rgba(0,0,0,0.1) 80%,
                                          rgba(0,0,0,0) 100%)`,
                                    }}
                                />

                                <div className="absolute w-[50%] top-[33.3%] bottom-0 p-[4%] left-[-1%] z-10">
                                    <h2 className="text-white text-5xl font-semibold">{movie.meta.origin_name}</h2>
                                    <div className="flex items-center text-gray-300 text-sm space-x-4 mt-3 mb-1">
                                        <span className="border border-solid border-orange-400 text-white px-2 py-0.5 rounded">
                                            Mới
                                        </span>
                                        <span>|</span>
                                        <span className="border border-solid border-orange-400 text-white px-2 py-0.5 rounded">
                                            {movie.meta.year}
                                        </span>
                                        <span>|</span>
                                        {movie.meta.tmdb?.type === 'tv' && (
                                            <span className="border border-solid border-orange-400 text-white px-2 py-0.5 rounded uppercase">
                                                {movie.meta.tmdb?.type ? `${movie.meta.tmdb?.type}` : ''}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center text-white text-sm space-x-1 mt-3 mb-4">
                                        <span className="flex items-center">
                                            <FaStar className="text-yellow-300 mr-1" />
                                            {movie.meta.tmdb.vote_average} |
                                        </span>

                                        <span className="flex items-center">{movie.meta.tmdb?.vote_count} votes</span>
                                    </div>
                                    <Link
                                        className="w-fit flex items-center gap-2 rounded-[8px] bg-orange-button
                                            px-[44px] py-[14px] text-[18px] font-medium text-white  hover:brightness-110 transition-all duration-300"
                                        to={config.routes.movie_detail.replace(':slug', movie.meta.slug)}
                                    >
                                        <FaPlay className="text-[20px] text-white" />
                                        Xem ngay
                                    </Link>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
            </Swiper>
            <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={8}
                slidesPerView={6}
                freeMode={true}
                navigation={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Navigation, Thumbs]}
                className="mySwiper mt-2 cursor-pointer"
            >
                {data &&
                    data.map((img, index) => (
                        <SwiperSlide key={index}>
                            <img
                                src={img.meta.thumb_full}
                                alt={img.meta.name}
                                className="w-full h-[128px] object-cover"
                            />
                        </SwiperSlide>
                    ))}
            </Swiper>
        </>
    );
}

export default SliderHome;
