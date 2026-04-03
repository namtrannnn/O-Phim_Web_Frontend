// // WatchLive.jsx
// import { useParams } from 'react-router-dom';
// import { useEffect, useState, useRef } from 'react';
// import { io } from 'socket.io-client';
// import axios from 'axios';

// // Khởi tạo socket.io client
// const socket = io('http://127.0.0.1:8000', {
//     transports: ['websocket'],
// });

// function WatchLive() {
//     const { id } = useParams(); // movie_id từ URL
//     const [timestamp, setTimestamp] = useState(0);
//     const [movieInfo, setMovieInfo] = useState(null);
//     const videoRef = useRef(null);

//     // 1. Fetch chi tiết phim
//     useEffect(() => {
//         axios
//             .get(`http://127.0.0.1:8000/api/phim-id/${id}`)
//             .then((res) => {
//                 console.log('res.data:', res.data);
//                 setMovieInfo(res.data); // res.data chứa toàn bộ object như ví dụ ở trên
//             })
//             .catch((err) => {
//                 console.error('Lỗi khi lấy thông tin phim:', err);
//             });
//     }, [id]);

//     // 2. Lắng nghe socket
//     useEffect(() => {
//         socket.emit('get_live_status');
//         socket.on('live_status', (data) => {
//             if (data[id]) {
//                 setTimestamp(data[id].timestamp);
//             }
//         });
//         socket.on('live_progress', (data) => {
//             if (data.movie_id === id) {
//                 setTimestamp(data.timestamp);
//             }
//         });
//         return () => {
//             socket.off('live_status');
//             socket.off('live_progress');
//         };
//     }, [id]);

//     // 3. Tua video khi timestamp thay đổi
//     useEffect(() => {
//         const video = videoRef.current;
//         if (video && Math.abs(video.currentTime - timestamp) > 0.5) {
//             video.currentTime = timestamp;
//         }
//     }, [timestamp]);

//     // 4. Nếu chưa có movieInfo, hiển thị loading
//     if (!movieInfo) {
//         return (
//             <div className="mt-[100px] px-4">
//                 <h2>Đang tải thông tin phim...</h2>
//             </div>
//         );
//     }

//     // Bây giờ, thông tin thực sự nằm ở movieInfo.movie
//     const nested = movieInfo.movie;
//     // Ví dụ, nested.name, nested.description, nested.video_url

//     return (
//         <div className="mt-[100px] px-4">
//             <h2 className="text-2xl font-semibold mb-4">Đang xem phim trực tiếp</h2>

//             <div className="mb-6">
//                 <h3 className="text-xl font-medium">{nested.name}</h3>
//                 {nested.description && <p className="text-gray-600 mt-1">{nested.description}</p>}
//             </div>

//             {nested.video_url ? (
//                 <div className="mb-4">
//                     <video
//                         ref={videoRef}
//                         src={nested.video_url}
//                         controls
//                         autoPlay
//                         onLoadedMetadata={(e) => {
//                             e.currentTarget.currentTime = timestamp;
//                         }}
//                         width="100%"
//                     />
//                 </div>
//             ) : (
//                 <p className="text-red-500">Chưa có link phát trực tiếp cho phim này.</p>
//             )}

//             {/* Nếu bạn muốn liệt kê danh sách tập, có thể dùng movieInfo.episodes */}
//             {movieInfo.episodes && movieInfo.episodes.length > 0 && (
//                 <div className="mt-6">
//                     <h4 className="font-semibold">Các server & tập phim:</h4>
//                     {movieInfo.episodes.map((serverObj, idx) => (
//                         <div key={idx} className="mb-4">
//                             <p className="font-medium">{serverObj.server_name}</p>
//                             <ul className="pl-4 list-disc">
//                                 {serverObj.server_data.map((ep) => (
//                                     <li key={ep.slug}>
//                                         Tập {ep.name}:
//                                         <a
//                                             href={ep.link_m3u8}
//                                             target="_blank"
//                                             rel="noreferrer"
//                                             className="text-blue-500 ml-1"
//                                         >
//                                             Xem trên server
//                                         </a>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     ))}
//                 </div>
//             )}

//             <div className="mt-4">
//                 <p>
//                     <span className="font-medium">Phim ID:</span> {id}
//                 </p>
//                 <p>
//                     <span className="font-medium">Thời gian hiện tại:</span> {timestamp}s
//                 </p>
//             </div>
//         </div>
//     );
// }

// export default WatchLive;
