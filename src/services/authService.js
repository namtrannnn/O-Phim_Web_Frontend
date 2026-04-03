import httpRequest from '../components/utils/httpRequest';
// import { success, error } from '~/components/SweetAlert2';

export const authLogin = async (data) => {
    try {
        const res = await httpRequest.post('/auth/login', data);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const authRegister = async (data) => {
    try {
        const res = await httpRequest.post('/auth/register', data);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const authMe = async () => {
    try {
        const res = await httpRequest.get('/auth/me', { withCredentials: true });
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const user_packages = async (username) => {
    try {
        const res = await httpRequest.get(`/user_packages/${username}`);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const paymentZalo = async (data) => {
    try {
        console.log('data', data);
        const res = await httpRequest.post('/zalo/create_payment', data);
        // console.log('zalo_payment', res.data);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const paymentZaloRental = async (data) => {
    try {
        const res = await httpRequest.post('/zalo/rent_movie', data);
        // console.log('zalo_payment', res.data);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const getRented = async (username) => {
    try {
        const res = await httpRequest.get(`/zalo/rented_movies/${username}`);
        // console.log('zalo_payment', res.data);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};

export const getAllPayment = async (username) => {
    try {
        const res = await httpRequest.get(`/zalo/all_payments/${username}`);
        return res.data;
    } catch (error) {
        console.log(error);
    }
};
