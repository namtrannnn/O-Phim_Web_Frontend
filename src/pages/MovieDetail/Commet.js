const Comment = ({ comment, onReply }) => (
    <div className="ml-4 mb-3 pl-4 border-l-2 border-gray-600">
        <div className="bg-white/5 rounded-xl p-3 shadow-sm">
            <p className="text-white">
                <span className="font-semibold text-orange-400">{comment.username}</span>: {comment.content}
            </p>
            <button
                onClick={() => onReply(comment)}
                className="mt-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
            >
                ↪ Phản hồi
            </button>

            {comment.children &&
                comment.children.map((child) => <Comment key={child._id} comment={child} onReply={onReply} />)}
        </div>
    </div>
);

export default Comment;
