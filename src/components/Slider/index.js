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
import config from '../../config';

function Slider({ data = [], slidesPerView = 4, height = 200 }) {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    // console.log('data slider', data);
    return (
        <>
            <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={slidesPerView}
                freeMode={true}
                navigation={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Navigation, Thumbs]}
                className="mySwiper mt-2 cursor-pointer"
            >
                {data &&
                    data.map((img, index) => (
                        <SwiperSlide key={index}>
                            <div className="relative overflow-hidden rounded-lg group">
                                <img
                                    src={img.meta.thumb_full}
                                    alt={img.meta.name}
                                    className="w-full object-cover"
                                    style={{
                                        height: `${height}px`,
                                    }}
                                />
                                <div className="mt-1 text-[15px]">{img.meta.name}</div>
                                <Link
                                    to={config.routes.movie_detail.replace(':slug', img.meta?.slug)}
                                    className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                >
                                    {/* <Link /> */}
                                    <FaPlay className="text-4xl text-green-400" />
                                </Link>
                            </div>
                        </SwiperSlide>
                    ))}
            </Swiper>
        </>
    );
}

export default Slider;
