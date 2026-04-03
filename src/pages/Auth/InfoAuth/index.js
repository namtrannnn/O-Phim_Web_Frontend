import { useState, useEffect } from 'react';
import { CiUser } from 'react-icons/ci';
import { FaRegUserCircle, FaHeart } from 'react-icons/fa';
import { MdOutlinePayments, MdPayment } from 'react-icons/md';
import { FaVideo } from 'react-icons/fa6';
import { useAuth } from '../../../contexts/AuthContext';
import * as AuthService from '../../../services/authService';
import * as FavoriteMovie from '../../../services/homeServices';
import ZaloPay from '../../../assets/Payment/zalo_pay.png';
import './index.css';

const tabs = [
    { key: 'profile', label: 'Thông tin tài khoản', icon: <FaRegUserCircle /> },
    { key: 'payments', label: 'Thanh toán', icon: <MdOutlinePayments /> },
    { key: 'plan', label: 'Gói cước', icon: <MdPayment /> },
    { key: 'favorites', label: 'Yêu thích', icon: <FaHeart /> },
    { key: 'rented', label: 'Phim đã thuê', icon: <FaVideo /> },
];

function TaiKhoan() {
    const { user } = useAuth();
    // console.log('user', user);
    const [activeTab, setActiveTab] = useState('profile');
    const [dataPlan, setDataPlan] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [rented, setRented] = useState([]);
    const [payments, setPayments] = useState([]);
    useEffect(() => {
        const fetch = async () => {
            if (activeTab === 'plan') {
                const res = await AuthService.user_packages(user.username);
                setDataPlan(res.packages);
            } else if (activeTab === 'favorites') {
                const res = await FavoriteMovie.getFavorites(user.email);
                setFavorites(res.data);
            } else if (activeTab === 'rented') {
                const res = await AuthService.getRented(user.username);
                setRented(res.data);
            } else if (activeTab === 'payments') {
                const res = await AuthService.getAllPayment(user.username);
                setPayments(res.data);
            }
        };
        fetch();
    }, [activeTab, user]);
    console.log('phim', payments);

    return (
        <div className="mt-[77px] min-h-screen p-6">
            <div className="max-w-7xl mx-auto bg-[#232323] text-white rounded-lg shadow-md flex">
                <aside className="w-64 border-r border-gray-600 p-6">
                    <div className="flex items-center space-x-3 mb-8">
                        <CiUser className="text-4xl text-orange-500" />
                        <div>
                            <p className="font-semibold ">{user.username}</p>
                            {/* <p className="text-sm ">{user.email}</p> */}
                        </div>
                    </div>
                    <nav className="space-y-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                className={`w-full text-left px-4 py-2 rounded-lg transition-colors  flex items-center gap-2
                  ${
                      activeTab === tab.key
                          ? 'bg-orange-100 text-orange-600 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100'
                  }`}
                                onClick={() => setActiveTab(tab.key)}
                            >
                                <span>{tab.icon}</span> {tab.label}
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Content */}
                <section className="flex-1 p-4 text-white">
                    {activeTab === 'profile' && (
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Thông tin cá nhân</h2>
                            <div className="relative z-0 w-full mb-7 group">
                                <input
                                    type="text"
                                    name="username"
                                    id="username"
                                    className="block py-2.5 px-2 w-full text-sm text-white bg-transparent border border-gray-500 rounded-md appearance-none focus:outline-none focus:ring-0 focus:border-[#fe592a] peer"
                                    placeholder=""
                                    value={user.username}
                                />
                                <label
                                    htmlFor="username"
                                    className="absolute ml-2 px-2 text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5 z-10 bg-[#232323]"
                                >
                                    Username
                                </label>
                            </div>
                            <div className="relative z-0 w-full mb-7 group">
                                <input
                                    type="text"
                                    name="username"
                                    id="username"
                                    className="block py-2.5 px-2 w-full text-sm text-white bg-transparent border border-gray-500 rounded-md appearance-none focus:outline-none focus:ring-0 focus:border-[#fe592a] peer"
                                    placeholder=""
                                    value={user.email}
                                />
                                <label
                                    htmlFor="username"
                                    className="absolute ml-2 px-2 text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5 z-10 bg-[#232323]"
                                >
                                    Email
                                </label>
                            </div>
                            <div className="relative z-0 w-full mb-5 group">
                                <input
                                    type="text"
                                    name="phone"
                                    id="phone"
                                    className="block py-2.5 px-2 w-full text-sm text-white bg-transparent border border-gray-500 rounded-md appearance-none focus:outline-none focus:ring-0 focus:border-[#fe592a] peer"
                                    placeholder=""
                                    // value={user.email}
                                />
                                <label
                                    htmlFor="phone"
                                    className="absolute ml-2 px-2 text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5 z-10 bg-[#232323]"
                                >
                                    Phone
                                </label>
                            </div>
                            <div className="relative z-0 w-full mb-5 group">
                                <input
                                    type="text"
                                    name="sex"
                                    id="sex"
                                    className="block py-2.5 px-2 w-full text-sm text-white bg-transparent border border-gray-500 rounded-md appearance-none focus:outline-none focus:ring-0 focus:border-[#fe592a] peer"
                                    placeholder=""
                                    // value={user.email}
                                />
                                <label
                                    htmlFor="sex"
                                    className="absolute ml-2 px-2 text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5 z-10 bg-[#232323]"
                                >
                                    Giới tính
                                </label>
                            </div>
                        </div>
                    )}

                    {activeTab === 'payments' && (
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Lịch sử giao dịch</h2>
                            <table className="package-table">
                                <thead>
                                    <th>Ngày mua</th>
                                    <th>Loại</th>
                                    <th>Phương thức </th>
                                    <th>Mô tả</th>
                                    <th>Số tiền </th>
                                    <th>Trạng thái</th>
                                </thead>
                                <tbody>
                                    {payments?.map((item, index) => {
                                        const isExpired = item.expired_at && new Date(item.expired_at) < new Date();
                                        const purchaseDate = item.created_at || item.rented_at;
                                        const formattedDate = new Date(purchaseDate).toLocaleDateString('vi-VN');

                                        return (
                                            <tr key={index}>
                                                <td className="text-orange-400 font-semibold">{formattedDate}</td>
                                                <td>{item.type === 'package' ? 'Gói cước' : 'Thuê phim'}</td>
                                                <td>
                                                    <div className="flex justify-center">
                                                        <img src={ZaloPay} alt="" className="w-[38px] h-[38px]" />
                                                    </div>
                                                </td>
                                                <td className="text-orange-400 font-semibold">
                                                    {item.package_name || item.movie_title}
                                                </td>
                                                <td>{item.amount?.toLocaleString('vi-VN')} đ</td>
                                                <td>
                                                    <div
                                                        className={`inline-block px-4 py-2 rounded-full font-semibold text-white whitespace-nowrap ${
                                                            item.status === 'success'
                                                                ? isExpired
                                                                    ? 'bg-red-500'
                                                                    : 'bg-green-500'
                                                                : 'bg-yellow-500'
                                                        }`}
                                                    >
                                                        {item.status === 'success'
                                                            ? isExpired
                                                                ? 'Hết hạn'
                                                                : 'Thành công'
                                                            : 'Đang xử lý'}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'plan' && (
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Gói cước của bạn</h2>
                            <table className="package-table">
                                <thead>
                                    <th>Tên gói</th>
                                    <th>Ngày bắt đầu</th>
                                    <th>Ngày kết thúc</th>
                                    <th>Thanh toán</th>
                                    <th>Trạng thái</th>
                                </thead>
                                <tbody>
                                    {dataPlan?.map((item, index) => {
                                        const isExpired = new Date(item.next_payment_date) < new Date();
                                        return (
                                            <tr key={index}>
                                                <td className="text-orange-400 font-semibold">{item.package_name}</td>
                                                <td>{item.start_date}</td>
                                                <td>{item.next_payment_date}</td>
                                                <td>{item.amount} đ</td>
                                                <td>
                                                    <div
                                                        className={`inline-block px-4 py-2 rounded-full font-semibold text-white whitespace-nowrap ${
                                                            isExpired ? 'bg-red-500' : 'bg-green-500 '
                                                        }`}
                                                    >
                                                        {isExpired ? 'Hết hạn' : 'Còn hạn'}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'favorites' && (
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Phim yêu thích</h2>
                            {/* Replace with favorites grid */}
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {favorites?.map((item, idx) => (
                                    <div key={idx}>
                                        <img src={item.meta.thumb_full} alt={item.meta.name} />
                                        <div className="mt-1">{item.meta.name}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'rented' && (
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Danh sách phim đã thuê</h2>
                            <table className="package-table">
                                <thead>
                                    <th>Tên phim</th>
                                    <th>Thời hạn (Ngày)</th>
                                    <th>Giá phim</th>
                                    <th>Ngày bắt đầu</th>
                                    <th>Ngày kết thúc</th>
                                    <th>Trạng thái</th>
                                </thead>
                                <tbody>
                                    {rented?.map((item, index) => {
                                        const startDate = new Date(item.rented_at);
                                        const endDate = new Date(item.expired_at);
                                        const now = new Date();
                                        const durationDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
                                        const isExpired = endDate < now;
                                        // const isExpired = new Date(item.next_payment_date) < new Date();
                                        return (
                                            <tr key={index}>
                                                <td className="text-orange-400 font-semibold">{item.movie_title}</td>
                                                <td>{durationDays} ngày</td>
                                                <td>50.000 đ</td>
                                                <td>{startDate.toLocaleDateString()}</td>
                                                <td>{endDate.toLocaleDateString()}</td>
                                                <td>
                                                    <div
                                                        className={`inline-block px-4 py-2 rounded-full font-semibold text-white whitespace-nowrap ${
                                                            isExpired ? 'bg-red-500' : 'bg-green-500'
                                                        }`}
                                                    >
                                                        {isExpired ? 'Hết hạn' : 'Còn hạn'}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

export default TaiKhoan;
