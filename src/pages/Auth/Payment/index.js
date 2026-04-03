import { useState } from 'react';
import { FaShoppingCart, FaCreditCard } from 'react-icons/fa';
import { useAuth } from '../../../contexts/AuthContext';
import zaloPay from '../../../assets/Payment/zalo_pay.png';
import bank from '../../../assets/Payment/bank.png';
import atmcart from '../../../assets/Payment/atm_card.png';
import momo from '../../../assets/Payment/momo.png';
import * as Payment from '../../../services/authService';
import { useLocation } from 'react-router-dom';

const packages = [
    { id: '1m', label: '1 Tháng', price: 44000 },
    { id: '3m', label: '3 Tháng', price: 132000 },
    { id: '6m', label: '6 Tháng', price: 264000 },
    { id: '12m', label: '12 Tháng', price: 528000 },
];
const methods = [
    { id: 'zalo', label: 'Zalo Pay', icon: zaloPay },
    { id: 'bank', label: 'Bank', icon: bank },
    { id: 'atm', label: 'ATM Card', icon: atmcart },
    { id: 'momo', label: 'Ví MoMo', icon: momo },
];

export default function SubscriptionPaymentPage() {
    const { user } = useAuth();
    const [step] = useState(1);
    const [pkg, setPkg] = useState('1m');
    const [method, setMethod] = useState('zalo');
    const [coupon, setCoupon] = useState('');
    const [discount, setDiscount] = useState(0);
    const { state } = useLocation();
    console.log(state); // done luôn!

    const selectedPackage = packages.find((p) => p.id === pkg);
    const basePrice = selectedPackage.price;
    const discountValue = basePrice * discount;
    const total = basePrice - discountValue;

    const applyCoupon = () => {
        if (coupon === 'GIAM10') {
            setDiscount(0.1);
        } else {
            setDiscount(0);
        }
    };

    const today = new Date();
    const next = new Date();
    if (state) {
        next.setDate(today.getDate() + 2); // +2 ngày
    } else {
        next.setMonth(next.getMonth() + parseInt(pkg)); // + theo tháng
    }

    const handlePayment = async () => {
        const username = user.username;
        const package_name = packages.find((item) => item.id === pkg).label;
        const data = {
            username,
            amount: total,
            package_name,
            start_date: today.toLocaleDateString(),
            next_payment_date: next.toLocaleDateString(),
        };

        if (state) {
            const dataRental = {
                username,
                movie_id: state.movie_id,
                movie_title: state.name,
            };
            const res = await Payment.paymentZaloRental(dataRental);
            if (res?.order_url) {
                window.location.href = res.order_url;
            }
            return;
        } else {
            const res = await Payment.paymentZalo(data);
            if (res?.order_url) {
                window.location.href = res.order_url;
            }
            return;
        }
    };

    return (
        <div className="min-h-screen mt-[77px] text-white py-8 px-4">
            <div className="max-w-5xl mx-auto">
                {/* Steps */}
                <div className="flex items-center mb-8">
                    <div className="flex items-center flex-col gap-2">
                        <div className={`p-3 rounded-full ${step >= 1 ? 'bg-orange-500' : 'bg-gray-700'}`}>
                            <FaShoppingCart />
                        </div>
                        <span className="ml-2 mr-6 text-sm">Chọn gói & Hình thức thanh toán</span>
                    </div>
                    <div className="flex-1 h-px bg-gray-700" />
                    <div className="flex items-center flex-col ml-6 gap-2">
                        <div className={`p-3 rounded-full ${step >= 2 ? 'bg-orange-500' : 'bg-gray-700'}`}>
                            <FaCreditCard />
                        </div>
                        <span className="ml-2 text-sm">Xác nhận</span>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Left */}
                    <div className="md:w-1/2 space-y-8">
                        {/* Gói phim chỉ hiển thị nếu KHÔNG có state (tức là mua gói) */}
                        {!state && (
                            <div>
                                <h3 className="text-lg font-medium mb-3">Gói phim:</h3>
                                <div className="">
                                    {packages.map((p) => (
                                        <div className="mb-5" key={p.id}>
                                            <button
                                                onClick={() => {
                                                    setPkg(p.id);
                                                    setDiscount(0);
                                                }}
                                                className={`w-full flex items-center p-3 rounded-lg ${
                                                    pkg === p.id
                                                        ? 'bg-orange-400 text-white font-semibold'
                                                        : 'bg-[#333333]'
                                                } focus:outline-none`}
                                            >
                                                <input
                                                    type="radio"
                                                    checked={pkg === p.id}
                                                    onChange={() => setPkg(p.id)}
                                                    className="mr-3"
                                                />
                                                {p.label}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {state && (
                            <div>
                                <h3 className="text-lg font-medium mb-3">
                                    {state.type === 'series' ? 'Phim Bộ' : 'Phim Lẻ'}
                                </h3>
                                <div className="flex items-center gap-5 px-2 py-3 border rounded-xl border-orange-400">
                                    <img
                                        src={state.thumbnail}
                                        alt={state.name}
                                        className="w-[120px] h-[120px] object-cover"
                                    />
                                    <div>{state.name}</div>
                                </div>
                            </div>
                        )}

                        <div>
                            <h3 className="text-lg font-medium mb-3">Chọn hình thức thanh toán:</h3>
                            <div className="">
                                {methods.map((m) => (
                                    <div className="mb-5" key={m.id}>
                                        <button
                                            onClick={() => setMethod(m.id)}
                                            className={`w-full flex items-center justify-between p-3 rounded-lg ${
                                                method === m.id
                                                    ? 'bg-orange-400 text-white font-semibold'
                                                    : 'bg-[#333333]'
                                            } focus:outline-none`}
                                        >
                                            <div className="flex items-center">
                                                <input
                                                    type="radio"
                                                    checked={method === m.id}
                                                    onChange={() => setMethod(m.id)}
                                                    className="mr-3"
                                                />
                                                {m.label}
                                            </div>
                                            <img src={m.icon} alt={m.label} className="h-6" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right */}
                    <div className="md:w-1/2 bg-[#333333] p-6 rounded-lg">
                        <h3 className="text-2xl font-semibold mb-4">Thông tin thanh toán</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-[#ffffffb3]">Tài khoản DANET</span>
                                <span className="text-orange-500">{user?.username}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#ffffffb3]">Dịch vụ</span>
                                <span>Phim gói (Không tự động gia hạn)</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#ffffffb3]">Giá tiền</span>
                                <span className="text-orange-500">
                                    {state ? '50.000 ' : `${basePrice.toLocaleString()} `}đ
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#ffffffb3]">Giảm giá</span>
                                <span className="text-orange-500">{discountValue.toLocaleString()} đ</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#ffffffb3]">Ngày có hiệu lực</span>
                                <span>{today.toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#ffffffb3]">Kỳ thanh toán tiếp theo</span>
                                <span>{next.toLocaleDateString()}</span>
                            </div>
                        </div>
                        <div className="mt-4">
                            <h4 className="font-medium mb-2">Nhập mã giảm giá</h4>
                            <div className="flex gap-2 items-center">
                                <input
                                    type="text"
                                    placeholder="Nhập mã giảm giá"
                                    value={coupon}
                                    onChange={(e) => setCoupon(e.target.value)}
                                    className="flex-1 p-2 rounded bg-gray-900 border border-gray-700 focus:outline-none"
                                />
                                <button
                                    onClick={applyCoupon}
                                    className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
                                >
                                    Áp dụng
                                </button>
                            </div>
                        </div>
                        <div className="mt-6 border-t border-gray-700 pt-4 flex justify-between items-center text-lg font-semibold">
                            <span>Tổng thanh toán</span>
                            <span className="text-orange-500">{state ? '50.000 ' : `${total.toLocaleString()} `}đ</span>
                        </div>
                        <button
                            onClick={handlePayment}
                            className="mt-6 w-full bg-orange-button text-white py-3 rounded font-semibold"
                        >
                            THANH TOÁN
                        </button>
                        <p className="mt-4 text-xs text-gray-400">
                            Bằng việc thanh toán, bạn đã đồng ý với các
                            <a href="#" className="ml-1 text-orange-400 underline">
                                điều khoản sử dụng
                            </a>
                            ,{' '}
                            <a href="#" className="text-orange-400 underline">
                                chính sách
                            </a>{' '}
                            của DANET
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
