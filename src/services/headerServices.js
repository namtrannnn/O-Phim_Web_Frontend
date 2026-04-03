import httpRequest from '../components/utils/httpRequest';
// import { success, error } from '~/components/SweetAlert2';

export const getCategories = async () => {
    try {
        const res = await httpRequest.get('/the-loai/all');
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const getCategoriesCountry = async () => {
    try {
        const res = await httpRequest.get('/quoc-gia');
        return res.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const getPhimLe = async () => {
    try {
        const res = await httpRequest.get('/phim-le');
        console.log(res);
        return res.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const getPhimBo = async () => {
    try {
        const res = await httpRequest.get('/phim-bo');
        console.log(res);
        return res.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const getPhimTheLoai = async (slug) => {
    try {
        const res = await httpRequest.get(`/the-loai/${slug}`);
        console.log(res);
        return res.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const getPhimQuocGia = async (slug) => {
    try {
        const res = await httpRequest.get(`/quoc-gia/${slug}`);
        console.log(res);
        return res.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const searchPhim = async (keyword) => {
    try {
        const res = await httpRequest.get(`/tim-kiem?q=${encodeURIComponent(keyword)}`);
        return res.data;
    } catch (error) {
        console.log('Lỗi tìm kiếm:', error);
    }
};

export const getPhimGoi = async () => {
    try {
        const res = await httpRequest.get('/get_all_premium_movies');
        return res.data.data;
    } catch (error) {
        console.log(error);
    }
};
