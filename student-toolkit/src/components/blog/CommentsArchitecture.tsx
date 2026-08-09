import React, { useState, useEffect } from 'react';
import { MessageSquare, ThumbsUp, Send, User } from 'lucide-react';
import { CommentItem } from '../../types';

interface CommentsArchitectureProps {
  articleId: string;
  initialComments?: CommentItem[];
}

export const CommentsArchitecture: React.FC<CommentsArchitectureProps> = ({
  articleId,
  initialComments = [],
}) => {
  const storageKey = `comments_${articleId}`;
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        setComments(JSON.parse(saved));
      } catch {
        setComments(initialComments);
      }
    } else {
      setComments(initialComments);
    }
  }, [articleId, storageKey, initialComments]);

  const saveComments = (newComments: CommentItem[]) => {
    setComments(newComments);
    localStorage.setItem(storageKey, JSON.stringify(newComments));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !authorName.trim()) return;

    setIsSubmitting(true);

    const newComment: CommentItem = {
      id: `comment_${Date.now()}`,
      author: authorName.trim(),
      text: commentText.trim(),
      createdAt: 'Just now',
      likes: 0,
      userLiked: false,
    };

    setTimeout(() => {
      saveComments([newComment, ...comments]);
      setCommentText('');
      setIsSubmitting(false);
    }, 300);
  };

  const handleLike = (id: string) => {
    const updated = comments.map((c) => {
      if (c.id === id) {
        const liked = !c.userLiked;
        return {
          ...c,
          userLiked: liked,
          likes: liked ? c.likes + 1 : c.likes - 1,
        };
      }
      return c;
    });
    saveComments(updated);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-600" /> Academic Discussion ({comments.length})
        </h3>
        <span className="text-xs text-slate-400 font-medium">Join the Conversation</span>
      </div>

      {/* New Comment Submission Form */}
      <form onSubmit={handleSubmit} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Your Name (e.g., Alex M., Senior Pre-Med)"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <textarea
          required
          rows={3}
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Share your academic insights, questions, or additional study tips..."
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" /> Post Comment
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-center py-6 text-xs text-slate-400">
            No comments yet. Be the first student to start the discussion!
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 rounded-2xl bg-slate-50/60 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold text-xs flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                      {comment.author}
                    </h5>
                    <span className="text-[10px] text-slate-400">{comment.createdAt}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleLike(comment.id)}
                  className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg transition ${
                    comment.userLiked
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600'
                  }`}
                >
                  <ThumbsUp className="w-3 h-3" /> {comment.likes}
                </button>
              </div>

              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
                {comment.text}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
