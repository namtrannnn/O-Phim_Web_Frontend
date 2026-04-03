import { useState } from 'react';
import { FaGoogle } from 'react-icons/fa';
import { IoMdClose } from 'react-icons/io';
import { FaEye } from 'react-icons/fa';
import RegisterModal from './Signup';
import * as authService from '../../services/authService';
import { useAuth } from '../../contexts/AuthContext';

function LoginModal({ show, onClose, onSwitchToRegister }) {
    const { setUser } = useAuth();
    const [showRegister, setShowRegister] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        if (!email || !password) return setError('Vui lòng nhập đầy đủ thông tin');

        try {
            const data = { email, password };
            const res = await authService.authLogin(data);
            console.log('res', res);
            if (res?.status) {
                onClose();
                setEmail('');
                setPassword('');
                setError('');
                console.log('Đăng nhập thành công:', res.user);
                localStorage.setItem('accessToken', res.access_token);
                setUser(res.user);
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.detail || 'Đăng nhập thất bại');
        }
    };

    if (!show) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-[#1d1d1d] text-white px-6 py-8 rounded-lg w-96 relative">
                <button onClick={onClose} className="absolute top-8 right-6 text-white text-xl">
                    <IoMdClose />
                </button>
                <h2 className="text-2xl font-bold mb-6">Đăng Nhập</h2>
                <div className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Email"
                        className="bg-transparent border border-gray-500 px-4 py-2 rounded outline-none placeholder:text-sm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <div className="relative">
                        <input
                            type="password"
                            placeholder="Password"
                            className="bg-transparent border border-gray-500 px-4 py-2 w-full rounded outline-none placeholder:text-sm"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <span className="absolute top-3 right-3 cursor-pointer text-white">
                            <FaEye />
                        </span>
                    </div>
                    {error && <p className="text-red-400 text-sm">{error}</p>}
                    <div className="flex justify-between items-center text-sm text-gray-300">
                        <label className="flex items-center gap-1">
                            <input type="checkbox" />
                            Nhớ tài khoản
                        </label>
                        <span className="cursor-pointer hover:underline">Quên mật khẩu?</span>
                    </div>
                    <button
                        className="bg-orange-button text-white py-2 rounded hover:bg-green-600 font-semibold"
                        onClick={handleLogin}
                    >
                        ĐĂNG NHẬP
                    </button>
                    <p className="text-center text-sm">
                        Chưa có tài khoản?{' '}
                        <span className="text-primary cursor-pointer hover:underline" onClick={onSwitchToRegister}>
                            Đăng ký
                        </span>
                        <RegisterModal
                            show={showRegister}
                            onClose={() => setShowRegister(false)}
                            onSwitchToLogin={() => onClose()} // dùng onClose từ props để hiện lại LoginModal nếu cần
                        />
                    </p>
                    <div className="flex items-center gap-2 my-2">
                        <hr className="flex-1 border-gray-600" />
                        <span className="text-sm">hoặc kết nối tài khoản</span>
                        <hr className="flex-1 border-gray-600" />
                    </div>
                    <div className="flex justify-center gap-4">
                        <button className="bg-black border p-2 rounded-full">
                            <FaGoogle className="text-red-500" />
                        </button>
                        {/* <button className="bg-black border p-2 rounded-full">
                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/3239/3239950.png"
                                    alt="QR"
                                    className="w-5 h-5"
                                />
                            </button> */}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginModal;
