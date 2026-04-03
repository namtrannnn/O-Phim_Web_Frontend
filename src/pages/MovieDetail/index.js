import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaClock, FaRegClock } from 'react-icons/fa6';
import { FaHeart, FaSearch, FaStar, FaRegEye, FaCommentAlt } from 'react-icons/fa';
import { RiMovie2Line } from 'react-icons/ri';
import Slider from '../../components/Slider';
import * as homeService from '../../services/homeServices';
import { useAuth } from '../../contexts/AuthContext';
import config from '../../config';
import { CiHeart } from 'react-icons/ci';
import Comment from './Commet';

function MovieDetail() {
    const navigation = useNavigate();
    const { slug } = useParams();
    const [showFullContent, setShowFullContent] = useState(false);
    const { user } = useAuth();

    const [detail, setDetail] = useState(null);
    const [suggested, setSuggested] = useState(null);
    const [episodes, setEpisodes] = useState(null);

    const [currentServerIndex, setCurrentServerIndex] = useState(0);
    const [currentEp, setCurrentEp] = useState(null);
    const [isRented, setIsRented] = useState(false);
    useEffect(() => {
        const checkRented = async () => {
            try {
                const res = await homeService.getRentedMovies(user.username);
                const rentedMovieIds = res.rented_movie_ids;
                const isMovieRented = rentedMovieIds.includes(detail._id);
                setIsRented(isMovieRented);
            } catch (error) {
                console.error('Failed to check rented movies', error);
            }
        };

        if (user && detail?._id) {
            checkRented();
        }
    }, [user, detail?._id]);
    console.log('isRented', isRented);
    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const data = await homeService.getDetailMovie(slug);
                setDetail(data.data.movie);
                setEpisodes(data.data.episodes);
                setSuggested(data.suggested);
                // console.log('data', data)
                const firstEp = data.data.episodes?.[0]?.server_data?.[0];
                setCurrentEp(firstEp || null);
            } catch (error) {
                console.error('Lỗi khi fetch detail phim:', error);
            }
        };
        fetchDetail();
    }, [slug]);

    useEffect(() => {
        const fetch = async () => {
            const movie_id = detail?._id;
            const getCmt = await homeService.getComment(movie_id);
            setComments(getCmt.data);
        };
        fetch();
    }, [detail?._id]);

    const getTrimmedContent = (html, maxLength = 300) => {
        const textOnly = html.replace(/<[^>]+>/g, '');
        if (textOnly.length <= maxLength) return html;
        const shortText = textOnly.slice(0, maxLength) + '...';
        return `<p>${shortText}</p>`;
    };

    const handleBack = () => {
        navigation(-1);
    };

    const [isFavorite, setIsFavorite] = useState(false);
    console.log(detail, user);
    const toggleFavorite = async () => {
        const data = {
            movie_id: detail._id,
            user_email: user.email,
        };

        if (isFavorite) {
            const res = await homeService.removeFavorite(data);
            console.log('đã xoá yêu thích', res);
            setIsFavorite(false);
        } else {
            const res = await homeService.addFavorite(data);
            console.log('đã thêm yêu thích', res);
            setIsFavorite(true);
        }
    };

    const [comments, setComments] = useState([]);
    const [replyTo, setReplyTo] = useState(null);
    const [content, setContent] = useState('');

    function buildCommentTree(comments) {
        const map = {};
        const roots = [];

        comments.forEach((comment) => {
            comment.children = [];
            map[comment._id] = comment;
        });

        comments.forEach((comment) => {
            if (comment.parent_id) {
                map[comment.parent_id]?.children.push(comment);
            } else {
                roots.push(comment);
            }
        });

        return roots;
    }

    const handleAddComment = async () => {
        if (!content.trim()) return; // không cho gửi rỗng

        const payload = {
            movie_id: detail._id,
            username: user?.username,
            content: content.trim(),
            parent_id: replyTo?._id || null,
        };

        try {
            await homeService.addComment(payload);

            setContent('');
            setReplyTo(null);
            const res = await homeService.getComment(detail._id);
            const commentsList = res.data || [];
            const tree = buildCommentTree(commentsList);
            setComments(tree);
        } catch (err) {
            console.error('Error adding comment:', err.response?.data || err.message);
        }
    };

    console.log('data', comments);

    if (!detail) return <div className="mt-[77px] p-4 text-white">Loading...</div>;

    return (
        <div className="mt-[77px] bg-bg-body text-white min-h-screen">
            <div className="container-full px-4 py-6">
                {/* Title */}
                <h1 className="text-xl font-bold mb-4 flex items-center gap-4">
                    <FaArrowLeft className="cursor-pointer" onClick={() => handleBack()} />
                    {detail.name || detail.origin_name}
                </h1>
                {/* Video Player */}
                {!detail.is_premium || isRented ? (
                    currentEp ? (
                        <div className="w-full h-[500px] mb-4">
                            <iframe
                                src={currentEp.link_embed}
                                title={currentEp.name}
                                width="100%"
                                height="100%"
                                allowFullScreen
                                className="rounded-lg"
                            />
                        </div>
                    ) : (
                        <div className="w-full h-[500px] mb-4">
                            <iframe
                                src={detail.trailer_url}
                                title={detail.name}
                                width="100%"
                                height="100%"
                                allowFullScreen
                                className="rounded-lg"
                            />
                        </div>
                    )
                ) : (
                    <div className="text-center text-xl text-orange-500 mt-10">
                        Bạn cần thuê phim để xem nội dung này.
                    </div>
                )}

                {/* Chọn Server */}
                <div className="flex gap-2 flex-wrap mb-4">
                    {episodes.map((server, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                setCurrentServerIndex(idx);
                                // khi đổi server thì set luôn tập đầu của server mới
                                setCurrentEp(server.server_data?.[0] || null);
                            }}
                            className={`px-3 py-1 rounded text-sm ${
                                currentServerIndex === idx ? 'bg-orange-500 text-white' : 'bg-gray-600'
                            }`}
                        >
                            {server.server_name}
                        </button>
                    ))}
                </div>
                <div className="flex items-start lg:flex-row gap-6">
                    <div className="w-[25%]">
                        <img
                            src={detail.thumb_url}
                            alt={detail.origin_name}
                            className="w-full h-[384px] object-cover"
                        />
                    </div>
                    <div className="lg:w-1/3 ml-4 text-[16px] space-y-4">
                        <div className="text-xl uppercase font-semibold">{detail.name}</div>
                        <div className="flex items-center gap-4 text-primary text-xl">
                            {isFavorite ? (
                                <FaHeart className="text-2xl text-red-500 cursor-pointer" onClick={toggleFavorite} />
                            ) : (
                                <CiHeart className="text-2xl cursor-pointer" onClick={toggleFavorite} />
                            )}

                            <FaSearch />
                            <FaStar />
                        </div>
                        <div className="flex items-center text-sm">
                            <span className="flex items-center gap-1">
                                <FaStar className="text-yellow-400" />
                                {detail.tmdb.vote_average} |
                            </span>
                            <span className="ml-[4px]"> {detail.tmdb.vote_count} votes</span>
                        </div>
                        <div className="flex items-center text-sm">
                            <span className="flex items-center gap-1">
                                <FaRegEye className="" />
                                {detail.view} lượt xem |
                            </span>
                            <span className="ml-[4px] flex items-center gap-1">
                                <FaClock className="" />
                                {detail.time}
                            </span>
                        </div>
                        <div className="flex items-center text-sm">
                            <div className="mr-1">Chất lượng:</div>
                            {detail.quality}
                        </div>
                        <div
                            className="text-sm leading-relaxed"
                            dangerouslySetInnerHTML={{
                                __html: showFullContent ? detail.content : getTrimmedContent(detail.content, 300),
                            }}
                        />
                        {detail.content && (
                            <button
                                className="mt-2 text-orange-500 text-sm hover:underline"
                                onClick={() => setShowFullContent(!showFullContent)}
                            >
                                {showFullContent ? 'Thu gọn' : 'Xem thêm'}
                            </button>
                        )}
                        <div>
                            {detail.is_premium && (
                                <button
                                    className="w-auto flex items-center gap-2 mt-2 bg-orange-button px-8 py-3 text-text rounded-xl text-lg font-semibold"
                                    onClick={() =>
                                        navigation(`${config.routes.thanh_toan}`, {
                                            state: {
                                                movie_id: detail._id,
                                                name: detail.name,
                                                thumbnail: detail.thumb_url,
                                                type: detail.type,
                                            },
                                        })
                                    }
                                >
                                    <RiMovie2Line /> Thuê phim
                                </button>
                            )}
                        </div>
                    </div>
                    <ul className="space-y-3 text-[15px] ml-3 text-bg-search">
                        <li>
                            Đạo diễn:
                            <span className="text-white">
                                {detail.director.length > 1
                                    ? detail.director.map((ac, idx) => (
                                          <span key={idx} className="mr-1">
                                              {ac}
                                              {idx < detail.director.length - 1 ? ',' : ''}
                                          </span>
                                      ))
                                    : ' Đang cập nhật'}
                            </span>
                        </li>

                        <li>
                            Diễn viên:
                            <span className="text-white">
                                {detail.actor.length > 0
                                    ? detail.actor.map((ac, idx) => (
                                          <span key={idx} className="mr-1">
                                              {ac}
                                              {idx < detail.actor.length - 5 ? ',' : ''}
                                          </span>
                                      ))
                                    : ' Đang cập nhật'}
                            </span>
                        </li>

                        <li>
                            Danh mục: <span className="text-white">{detail.type || ''}</span>
                        </li>
                        <li>
                            Thời lượng: <span className="text-white">{detail.episode_total || ''}</span>
                        </li>
                        <li>
                            Quốc gia:{' '}
                            <span className="text-white">
                                {detail.country.map((ac, idx) => (
                                    <span key={idx} className="ml-1">
                                        {ac.name}
                                        {idx < detail.category.country - 1 ? ',' : ''}
                                    </span>
                                ))}
                            </span>
                        </li>
                        <li>
                            Thể loại:{' '}
                            <span className="text-white">
                                {detail.category.map((ac, idx) => (
                                    <span key={idx} className="ml-1">
                                        {ac.name}
                                        {idx < detail.category.length - 1 ? ',' : ''}
                                    </span>
                                ))}
                            </span>
                        </li>
                        <li>
                            Năm phát hành: <span className="text-white">{detail.year}</span>
                        </li>
                    </ul>
                    {/* <div className="flex flex-wrap gap-2">
                        {detail.category?.map((cat) => (
                            <Link
                                key={cat.slug}
                                to={`/the-loai/${cat.slug}`}
                                className="px-2 py-1 bg-gray-600 rounded text-xs hover:bg-gray-500"
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div> */}
                </div>
                {/* Chọn Tập */}
                <div className="mt-10">
                    <div className="flex items-center gap-3 text-2xl font-semibold">
                        <div>Danh sách tập</div>
                        <div className="text-primary">|</div>
                        <div>{detail.episode_current || ''}</div>
                    </div>
                    <div className="h-[1px] w-full bg-white mt-1 mb-3 opacity-[0.4]"></div>
                    <div className="flex flex-wrap gap-2">
                        {episodes[0]?.server_data?.map((ep, epIdx) => (
                            <button
                                key={epIdx}
                                onClick={() => setCurrentEp(ep)}
                                className={`px-3 py-1 rounded-md text-sm ${
                                    ep.slug === currentEp?.slug ? 'bg-orange-button' : 'bg-gray-700 hover:bg-gray-600'
                                }`}
                            >
                                {ep.name}
                            </button>
                        ))}
                    </div>
                </div>
                {/* Comment  */}
                <div className="mt-10 w-full">
                    <div className="w-full flex items-center gap-2 text-white justify-center text-xl">
                        Bình luận
                        <FaCommentAlt />
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                        <div>Tổng 0 bình luận</div>
                        <div>
                            <select className="bg-bg-body text-white px-16 py-2 border border-white border-solid rounded-[8px]">
                                <option>Mới nhất</option>
                                <option>Cũ nhất</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 mt-5">
                        <div className="flex items-start gap-3 mt-5">
                            <div className="font-bold text-white">Anh</div>
                            <div className="flex-1">
                                <input
                                    type="text"
                                    className="w-full bg-transparent text-white border-b border-orange-400 outline-none px-4 py-2 placeholder-gray-300"
                                    placeholder="Viết bình luận..."
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                />
                                {replyTo && (
                                    <p className="text-sm mt-2 text-gray-400">
                                        Đang phản hồi bình luận của{' '}
                                        <b className="text-orange-300">{replyTo.username}</b>
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="mt-4">
                            {comments &&
                                comments?.map((comment) => (
                                    <Comment key={comment._id} comment={comment} onReply={setReplyTo} />
                                ))}
                        </div>
                    </div>
                    <div className="mt-4 text-right">
                        <button
                            onClick={handleAddComment}
                            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl transition-colors font-semibold"
                        >
                            Bình luận
                        </button>
                    </div>
                </div>
                {/* Phim de xuat */}
                {suggested?.length > 0 && (
                    <div className="mt-10">
                        <h2 className="text-2xl font-semibold mb-4">Phim đề xuất</h2>
                        <Slider data={suggested} slidesPerView={5} />
                    </div>
                )}
            </div>
        </div>
    );
}

export default MovieDetail;
