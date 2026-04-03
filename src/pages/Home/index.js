// import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

import SliderHome from '../../layout/components/Slider';
import { PhimDeCu, XuHuong, PhimChieuRap, PhimHayMoiNgay, PhimMoiSapChieu, TheLoai } from './PhimDeCu';
import * as homeService from '../../services/homeServices';
import Slider from '../../components/Slider';

function Home() {
    const [topic, setTopic] = useState([]);

    // useEffect(() => {
    //     const fetch = async () => {
    //         const res = await homeService.getTopMovies();
    //         setTopic(res.top_views);
    //     };
    //     fetch();
    // }, []);
    // console.log('topic', topic);

    return (
        <div className="mt-[77px] bg-bg-body text-white">
            <SliderHome />
            <div className="px-8">
                <TheLoai />
                <PhimDeCu />
                <PhimChieuRap />
                <XuHuong />
                <PhimHayMoiNgay />
                <PhimMoiSapChieu />
            </div>

            <h2>Home</h2>
        </div>
    );
}

export default Home;
