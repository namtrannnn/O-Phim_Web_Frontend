import httpRequest from '../components/utils/httpRequest';
// import { success, error } from '~/components/SweetAlert2';

export const getMovies = async (page = 1) => {
    try {
        const res = await httpRequest.get(`/phim?page=${page}`);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const getTopMovies = async () => {
    try {
        const res = await httpRequest.get('/phim/top-view');
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const getDetailMovie = async (slug) => {
    try {
        const res = await httpRequest.get(`/phim/${slug}`);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const getTheLoai = async () => {
    try {
        const res = await httpRequest.get('/the-loai');
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const addFavorite = async (data) => {
    try {
        const res = await httpRequest.post('/favorites/add', data);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const removeFavorite = async (data) => {
    try {
        const res = await httpRequest.delete('/favorites/remove', { data });
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const getFavorites = async (email) => {
    const res = await httpRequest.get(`/favorites/${email}`);
    console.log(res.data);
    return res.data;
};

export const addComment = async (data) => {
    const res = await httpRequest.post('/comment', data);
    console.log(res.data);
    return res.data;
};

export const getComment = async (movie_id) => {
    console.log('movie_id', movie_id);
    const res = await httpRequest.get(`/comments/${movie_id}`);
    console.log(res.data);
    return res.data;
};

// homeServices.js
export const getRentedMovies = async (username) => {
    const res = await httpRequest.get(`/phim-da-thue?username=${username}`);
    return res.data;
};
