import { useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import { FaEye } from 'react-icons/fa';
import * as authService from '../../services/authService';

function RegisterModal({ show, onClose, onSwitchToLogin }) {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const handleRegister = async () => {
        setError('');
        setSuccess('');

        if (!username || !email || !password || !confirmPassword) {
            setError('Vui lòng điền đầy đủ thông tin');
            return;
        }

        if (password !== confirmPassword) {
            setError('Mật khẩu không khớp');
            return;
        }

        try {
            const data = { email, username, password };
            const res = await authService.authRegister(data);
            console.log('res', res);
            if (res?.status) {
                setSuccess(res.message);
                setTimeout(() => {
                    onClose();
                    onSwitchToLogin();
                }, 1500);
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.detail || 'Đăng ký thất bại');
        }
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-[#1d1d1d] text-white px-6 py-8 rounded-lg w-96 relative">
                <button onClick={onClose} className="absolute top-8 right-6 text-white text-xl">
                    <IoMdClose />
                </button>
                <h2 className="text-2xl font-bold mb-6">Đăng Ký</h2>
                <div className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Tên người dùng"
                        className="bg-transparent border px-4 py-2 rounded outline-none placeholder:text-sm"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Email"
                        className="bg-transparent border px-4 py-2 rounded outline-none placeholder:text-sm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <div className="relative">
                        <input
                            type="password"
                            placeholder="Mật khẩu"
                            className="bg-transparent border px-4 py-2 w-full rounded outline-none placeholder:text-sm"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <span className="absolute top-3 right-3 cursor-pointer text-white">
                            <FaEye />
                        </span>
                    </div>
                    <div className="relative">
                        <input
                            type="password"
                            placeholder="Nhập lại mật khẩu"
                            className="bg-transparent border px-4 py-2 w-full rounded outline-none placeholder:text-sm"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <span className="absolute top-3 right-3 cursor-pointer text-white">
                            <FaEye />
                        </span>
                    </div>
                    {error && <p className="text-red-400 text-sm">{error}</p>}
                    {success && <p className="text-green-400 text-sm">{success}</p>}
                    <button
                        className="bg-green-500 text-white py-2 rounded hover:bg-green-600 font-semibold"
                        onClick={handleRegister}
                    >
                        ĐĂNG KÝ
                    </button>
                    <p className="text-center text-sm">
                        Đã có tài khoản?{' '}
                        <span
                            className="text-primary cursor-pointer hover:underline"
                            onClick={() => {
                                onClose(); // đóng RegisterModal
                                onSwitchToLogin(); // mở lại LoginModal
                            }}
                        >
                            Đăng nhập
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default RegisterModal;
