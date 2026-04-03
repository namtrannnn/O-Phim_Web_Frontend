// import { useState, useEffect, useRef } from 'react';
// import { io } from 'socket.io-client';
// import axios from 'axios';

// const socket = io('http://127.0.0.1:8000', {
//     transports: ['websocket'],
// });

// function Live() {
//     const [movies, setMovies] = useState([]); // mảng { movie: { _id, name, … } }
//     const [currentMovie, setCurrentMovie] = useState(null);
//     const [timestamp, setTimestamp] = useState(0);
//     const [isPaused, setIsPaused] = useState(false); // trạng thái Pause/Resume
//     const intervalRef = useRef(null);

//     // 1. Lấy danh sách phim từ API
//     useEffect(() => {
//         axios
//             .get('http://127.0.0.1:8000/api/phim')
//             .then((res) => {
//                 setMovies(res.data.items || []);
//             })
//             .catch(console.error);
//     }, []);

//     // 2. Khi admin chọn phim để phát
//     const startLive = (movieObj) => {
//         // Nếu đã có interval trước đó (từ phim cũ), clear luôn
//         if (intervalRef.current) {
//             clearInterval(intervalRef.current);
//         }

//         setCurrentMovie(movieObj);
//         setTimestamp(0);
//         setIsPaused(false);

//         // Emit sự kiện bắt đầu live lên server
//         socket.emit('start_live', { movie_id: movieObj._id });
//     };

//     // 3. useEffect quản lý interval dựa trên currentMovie và isPaused
//     useEffect(() => {
//         // Nếu chưa chọn phim hoặc đang pause thì không tạo interval
//         if (!currentMovie || isPaused) {
//             // Nếu trước đó có interval chạy, clear nó
//             if (intervalRef.current) {
//                 clearInterval(intervalRef.current);
//                 intervalRef.current = null;
//             }
//             return;
//         }

//         // Nếu currentMovie tồn tại và đang không pause, tạo interval mới
//         intervalRef.current = setInterval(() => {
//             setTimestamp((prev) => {
//                 const next = prev + 1;
//                 // Emit update_progress với thời gian mới
//                 socket.emit('update_progress', {
//                     movie_id: currentMovie._id,
//                     timestamp: next,
//                 });
//                 return next;
//             });
//         }, 1000);

//         // Clean-up khi unmount hoặc khi currentMovie/isPaused thay đổi
//         return () => {
//             if (intervalRef.current) {
//                 clearInterval(intervalRef.current);
//                 intervalRef.current = null;
//             }
//         };
//     }, [currentMovie, isPaused]);

//     // 4. Toggle Pause/Resume
//     const togglePause = () => {
//         setIsPaused((prev) => !prev);
//     };

//     return (
//         <div className="mt-[100px] px-4">
//             <h2 className="text-2xl font-semibold mb-4">Chọn phim để phát trực tiếp</h2>
//             <ul>
//                 {movies.map((item) => {
//                     const movieObj = item.movie;
//                     return (
//                         <li key={movieObj._id} className="mb-3 flex items-center justify-between">
//                             <span>{movieObj.name}</span>
//                             <button
//                                 className="ml-4 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
//                                 onClick={() => startLive(movieObj)}
//                             >
//                                 Phát trực tiếp
//                             </button>
//                         </li>
//                     );
//                 })}
//             </ul>

//             {currentMovie && (
//                 <div className="mt-8 border-t pt-4">
//                     <h3 className="text-xl font-semibold mb-2">Đang phát: {currentMovie.name}</h3>
//                     <p className="mb-2">Thời gian: {timestamp}s</p>

//                     <button
//                         className={`px-4 py-2 rounded ${
//                             isPaused
//                                 ? 'bg-green-500 hover:bg-green-600 text-white'
//                                 : 'bg-red-500 hover:bg-red-600 text-white'
//                         }`}
//                         onClick={togglePause}
//                     >
//                         {isPaused ? 'Resume' : 'Pause'}
//                     </button>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default Live;
