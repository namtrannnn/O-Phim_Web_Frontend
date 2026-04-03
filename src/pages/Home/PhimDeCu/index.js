// import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import * as homeService from '../../../services/homeServices';
import Slider from '../../../components/Slider';

const TheLoai = () => {
    const [topic, setTopic] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await homeService.getTheLoai();
            // console.log('the loai', res);
            setTopic(res.data);
        };
        fetch();
    }, []);

    return (
        <div className="mt-[77px] bg-bg-body text-white">
            Thể loại yêu thích của bạn là gì
            {/* <Slider data={topic} slidesPerView={6} /> */}
        </div>
    );
};

const PhimDeCu = () => {
    const [topic, setTopic] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await homeService.getMovies(2);
            setTopic(res.items);
        };
        fetch();
    }, []);

    return (
        <div className="mt-[77px] bg-bg-body text-white">
            Phim đề cử
            <Slider data={topic} slidesPerView={5} height={550} />
        </div>
    );
};

const PhimHayMoiNgay = () => {
    const [topic, setTopic] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await homeService.getMovies(3);
            setTopic(res.items);
        };
        fetch();
    }, []);

    return (
        <div className="mt-[77px] bg-bg-body text-white">
            Phim hay mỗi ngày
            <Slider data={topic} slidesPerView={5} height={550} />
        </div>
    );
};

const XuHuong = () => {
    const [topic, setTopic] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await homeService.getMovies(4);
            setTopic(res.items);
        };
        fetch();
    }, []);
    return (
        <div className="mt-[77px] bg-bg-body text-white">
            Xu hướng xem nhiều nhất
            <Slider data={topic} slidesPerView={5} height={550} />
        </div>
    );
};

const PhimChieuRap = () => {
    const [topic, setTopic] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await homeService.getMovies(5);
            setTopic(res.items);
        };
        fetch();
    }, []);

    return (
        <div className="mt-[77px] bg-bg-body text-white">
            Phim chiếu rạp
            <Slider data={topic} slidesPerView={5} height={550} />
        </div>
    );
};

const PhimMoiSapChieu = () => {
    const [topic, setTopic] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await homeService.getMovies(6);
            setTopic(res.items);
        };
        fetch();
    }, []);

    return (
        <div className="mt-[77px] bg-bg-body text-white">
            Phim mới sắp chiếu
            <Slider data={topic} slidesPerView={5} height={550} />
        </div>
    );
};

export { PhimDeCu, PhimHayMoiNgay, PhimChieuRap, XuHuong, PhimMoiSapChieu, TheLoai };
