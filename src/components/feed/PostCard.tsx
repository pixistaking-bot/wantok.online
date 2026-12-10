import React, { useState, useRef } from 'react';
import {
  MoreHorizontal,
  Globe,
  Users,
  Lock,
  ThumbsUp,
  MessageCircle,
  Share2,
  Bookmark,
  Trash2,
  Copy,
  Send,
  Image as ImageIcon,
  Smile,
  Check,
  Heart,
  SmilePlus,
  Camera,
  X,
} from 'lucide-react';
import { Post, ReactionType, User } from '../../types';
import { useWantok } from '../../context/WantokContext';

interface PostCardProps {
  post: Post;
}

const REACTION_CONFIG: Record<
  ReactionType,
  { label: string; emoji: string; color: string; textColor: string }
> = {
  like: { label: 'Like', emoji: '👍', color: 'bg-emerald-600', textColor: 'text-emerald-600 dark:text-emerald-400 font-bold' },
  love: { label: 'Love', emoji: '❤️', color: 'bg-red-500', textColor: 'text-red-500 font-bold' },
  care: { label: 'Care', emoji: '🥰', color: 'bg-amber-500', textColor: 'text-amber-500 font-bold' },
  haha: { label: 'Haha', emoji: '😆', color: 'bg-yellow-500', textColor: 'text-yellow-500 font-bold' },
  wow: { label: 'Wow', emoji: '😮', color: 'bg-yellow-500', textColor: 'text-yellow-500 font-bold' },
  sad: { label: 'Sad', emoji: '😢', color: 'bg-blue-500', textColor: 'text-blue-500 font-bold' },
  angry: { label: 'Angry', emoji: '😡', color: 'bg-orange-600', textColor: 'text-orange-600 font-bold' },
};

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const {
    currentUser,
    reactToPost,
    toggleSavePost,
    deletePost,
    addComment,
    likeComment,
    sharePost,
    viewProfile,
  } = useWantok();

  const [showReactionsDock, setShowReactionsDock] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [showComments, setShowComments] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [commentImage, setCommentImage] = useState<string | null>(null);
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [sharedToast, setSharedToast] = useState(false);
  const [selectedPhotoPreview, setSelectedPhotoPreview] = useState<string | null>(null);

  const dockTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const commentInputRef = useRef<HTMLInputElement>(null);
  const commentFileInputRef = useRef<HTMLInputElement>(null);

  const handleCommentFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        if (ev.target?.result) setCommentImage(ev.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const totalReactions = Object.values(post.reactions).reduce((a, b) => a + b, 0);

  // Determine top reactions for visual badge
  const topReactions = (Object.entries(post.reactions) as [ReactionType, number][])
    .filter(([_, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([type]) => type);

  const handleMouseEnterButton = () => {
    if (dockTimeoutRef.current) clearTimeout(dockTimeoutRef.current);
    setShowReactionsDock(true);
  };

  const handleMouseLeaveButton = () => {
    dockTimeoutRef.current = setTimeout(() => {
      setShowReactionsDock(false);
    }, 400);
  };

  const handleSelectReaction = (type: ReactionType) => {
    reactToPost(post.id, type);
    setShowReactionsDock(false);
  };

  const handleDefaultLikeClick = () => {
    if (post.userReaction) {
      reactToPost(post.id, post.userReaction);
    } else {
      reactToPost(post.id, 'like');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.origin + '#post-' + post.id);
    setCopiedLink(true);
    setShowOptions(false);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleShare = () => {
    sharePost(post.id);
    setSharedToast(true);
    setTimeout(() => setSharedToast(false), 3000);
  };

  const handleSubmitComment = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!commentText.trim() && !commentImage) return;
    addComment(post.id, commentText, undefined, commentImage || undefined);
    setCommentText('');
    setCommentImage(null);
  };

  const handleSubmitReply = (parentCommentId: string) => {
    if (!replyText.trim()) return;
    addComment(post.id, replyText, parentCommentId);
    setReplyText('');
    setReplyingToId(null);
  };

  return (
    <article className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xs mb-4 transition-colors overflow-hidden">
      {/* Toast Alert for link copied or shared */}
      {copiedLink && (
        <div className="bg-emerald-600 text-white text-xs font-semibold py-1.5 px-4 text-center">
          Post link copied to clipboard!
        </div>
      )}
      {sharedToast && (
        <div className="bg-teal-600 text-white text-xs font-semibold py-1.5 px-4 text-center">
          Shared successfully to your Wantok community feed!
        </div>
      )}

      {/* HEADER: Author info, timestamp, more button */}
      <div className="p-3 sm:p-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            onClick={() => viewProfile(post.author)}
            className="w-10 h-10 rounded-full object-cover border-2 border-emerald-600 cursor-pointer shrink-0 hover:opacity-90 transition-opacity"
          />
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                onClick={() => viewProfile(post.author)}
                className="font-bold text-sm text-zinc-900 dark:text-zinc-100 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
              >
                {post.author.name}
              </span>

              {post.groupName && (
                <>
                  <span className="text-zinc-400 text-xs font-normal">▶</span>
                  <span className="font-semibold text-xs text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer">
                    {post.groupName}
                  </span>
                </>
              )}

              {post.feeling && (
                <span className="text-xs text-zinc-600 dark:text-zinc-400 font-normal">
                  is {post.feeling.text} {post.feeling.emoji}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 mt-0.5">
              <span>{post.timestamp}</span>
              {post.location && (
                <>
                  <span>·</span>
                  <span className="hover:underline cursor-pointer">{post.location}</span>
                </>
              )}
              <span>·</span>
              {post.privacy === 'public' && <Globe className="w-3 h-3 text-zinc-400" />}
              {post.privacy === 'friends' && <Users className="w-3 h-3 text-zinc-400" />}
              {post.privacy === 'only_me' && <Lock className="w-3 h-3 text-zinc-400" />}
            </div>
          </div>
        </div>

        {/* Options Menu */}
        <div className="relative">
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Post options"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {showOptions && (
            <div className="absolute right-0 top-9 w-48 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl py-1.5 z-30 text-xs animate-in fade-in duration-100">
              <button
                onClick={() => {
                  toggleSavePost(post.id);
                  setShowOptions(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-left cursor-pointer"
              >
                <Bookmark className={`w-4 h-4 ${post.isSaved ? 'text-amber-500 fill-amber-500' : ''}`} />
                <span>{post.isSaved ? 'Unsave post' : 'Save post'}</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-left cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>Copy link</span>
              </button>

              {post.author.id === currentUser.id && (
                <button
                  onClick={() => {
                    deletePost(post.id);
                    setShowOptions(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-left cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete post</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* BODY CONTENT */}
      {post.gradientBg ? (
        <div
          className="p-6 sm:p-10 flex items-center justify-center min-h-52 text-center"
          style={{ background: post.gradientBg }}
        >
          <p className="text-white font-extrabold text-xl sm:text-2xl leading-relaxed max-w-lg drop-shadow-md select-text">
            {post.content}
          </p>
        </div>
      ) : (
        <div className="px-3 sm:px-4 pb-2">
          <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-100 whitespace-pre-line leading-relaxed select-text">
            {post.content}
          </p>
        </div>
      )}

      {/* PHOTO & VIDEO GALLERY */}
      {post.videoUrl && (
        <div className="mt-2 overflow-hidden bg-black max-h-96 flex items-center justify-center">
          <video controls src={post.videoUrl} className="w-full max-h-96 object-contain" />
        </div>
      )}

      {post.images && post.images.length > 0 && (
        <div
          className={`mt-2 grid gap-1 ${
            post.images.length === 1
              ? 'grid-cols-1'
              : post.images.length === 2
              ? 'grid-cols-2'
              : post.images.length === 3
              ? 'grid-cols-3'
              : 'grid-cols-2'
          }`}
        >
          {post.images.map((item, i) => {
            const isVideo =
              item.startsWith('data:video/') ||
              item.endsWith('.mp4') ||
              item.endsWith('.webm') ||
              item.endsWith('.mov');

            return (
              <div
                key={i}
                onClick={() => !isVideo && setSelectedPhotoPreview(item)}
                className="relative overflow-hidden cursor-pointer max-h-96 bg-zinc-100 dark:bg-zinc-800"
              >
                {isVideo ? (
                  <video controls src={item} className="w-full h-full object-cover max-h-96" />
                ) : (
                  <img
                    src={item}
                    alt="Post media"
                    className="w-full h-full object-cover hover:scale-[1.01] transition-transform duration-300"
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Full Photo Modal on click */}
      {selectedPhotoPreview && (
        <div
          onClick={() => setSelectedPhotoPreview(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-xs cursor-zoom-out"
        >
          <img
            src={selectedPhotoPreview}
            alt="Preview"
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}

      {/* ENGAGEMENT STATS BAR */}
      <div className="px-3 sm:px-4 py-2 flex items-center justify-between text-xs text-zinc-500 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-1.5">
          {topReactions.length > 0 && (
            <div className="flex items-center -space-x-1">
              {topReactions.map(r => (
                <span
                  key={r}
                  className="w-5 h-5 rounded-full flex items-center justify-center text-xs bg-white dark:bg-zinc-900 border border-white dark:border-zinc-800 shadow-xs"
                >
                  {REACTION_CONFIG[r].emoji}
                </span>
              ))}
            </div>
          )}
          {totalReactions > 0 && (
            <span className="font-medium hover:underline cursor-pointer">
              {post.userReaction ? `You and ${Math.max(0, totalReactions - 1)} others` : totalReactions}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {post.comments.length > 0 && (
            <button
              onClick={() => setShowComments(!showComments)}
              className="hover:underline cursor-pointer"
            >
              {post.comments.length} comments
            </button>
          )}
          {post.sharesCount > 0 && (
            <span className="hover:underline cursor-pointer">{post.sharesCount} shares</span>
          )}
        </div>
      </div>

      {/* INTERACTIVE ACTION BUTTONS (LIKE, COMMENT, SHARE) */}
      <div className="px-2 py-1 flex items-center justify-between relative border-b border-zinc-100 dark:border-zinc-800">
        {/* REACTION DOCK POPOVER */}
        {showReactionsDock && (
          <div
            onMouseEnter={handleMouseEnterButton}
            onMouseLeave={handleMouseLeaveButton}
            className="absolute -top-12 left-2 z-30 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full shadow-2xl px-2 py-1 flex items-center gap-1 animate-in fade-in zoom-in-95 duration-150"
          >
            {(Object.keys(REACTION_CONFIG) as ReactionType[]).map(type => {
              const cfg = REACTION_CONFIG[type];
              return (
                <button
                  key={type}
                  onClick={() => handleSelectReaction(type)}
                  className="w-9 h-9 rounded-full hover:scale-135 hover:-translate-y-2 transition-all flex items-center justify-center text-xl cursor-pointer"
                  title={cfg.label}
                >
                  {cfg.emoji}
                </button>
              );
            })}
          </div>
        )}

        {/* LIKE / REACT BUTTON */}
        <div
          className="flex-1"
          onMouseEnter={handleMouseEnterButton}
          onMouseLeave={handleMouseLeaveButton}
        >
          <button
            onClick={handleDefaultLikeClick}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-semibold text-xs sm:text-sm cursor-pointer transition-colors"
          >
            {post.userReaction ? (
              <>
                <span className="text-base">{REACTION_CONFIG[post.userReaction].emoji}</span>
                <span className={REACTION_CONFIG[post.userReaction].textColor}>
                  {REACTION_CONFIG[post.userReaction].label}
                </span>
              </>
            ) : (
              <>
                <ThumbsUp className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                <span>Like</span>
              </>
            )}
          </button>
        </div>

        {/* COMMENT BUTTON */}
        <button
          onClick={() => {
            setShowComments(true);
            commentInputRef.current?.focus();
          }}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-semibold text-xs sm:text-sm cursor-pointer transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
          <span>Comment</span>
        </button>

        {/* SHARE BUTTON */}
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-semibold text-xs sm:text-sm cursor-pointer transition-colors"
        >
          <Share2 className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
          <span>Share</span>
        </button>
      </div>

      {/* COMMENTS SECTION */}
      {showComments && (
        <div className="p-3 sm:p-4 bg-zinc-50/70 dark:bg-zinc-900/50 space-y-3">
          {/* Comments List */}
          {post.comments.length > 0 && (
            <div className="space-y-3">
              {post.comments.map(c => (
                <div key={c.id} className="space-y-2">
                  <div className="flex items-start gap-2.5">
                    <img
                      src={c.author.avatar}
                      alt={c.author.name}
                      onClick={() => viewProfile(c.author)}
                      className="w-8 h-8 rounded-full object-cover shrink-0 cursor-pointer border border-emerald-600 mt-0.5"
                    />
                    <div className="flex-1">
                      <div className="inline-block bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/80 rounded-2xl px-3.5 py-2 shadow-2xs max-w-full">
                        <span
                          onClick={() => viewProfile(c.author)}
                          className="font-bold text-xs text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer block"
                        >
                          {c.author.name}
                        </span>
                        {c.content && (
                          <p className="text-xs text-zinc-800 dark:text-zinc-200 mt-0.5 whitespace-pre-line">
                            {c.content}
                          </p>
                        )}
                        {c.image && (
                          <div className="mt-2 max-h-52 rounded-xl overflow-hidden bg-black/10">
                            <img
                              src={c.image}
                              alt="Comment media"
                              className="max-h-52 w-auto object-cover rounded-xl"
                            />
                          </div>
                        )}
                      </div>

                      {/* Comment Actions (Like, Reply, Timestamp) */}
                      <div className="flex items-center gap-3 text-[11px] text-zinc-500 mt-1 pl-2">
                        <button
                          onClick={() => likeComment(post.id, c.id)}
                          className={`font-semibold cursor-pointer ${
                            c.userLiked
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'hover:underline text-zinc-600 dark:text-zinc-400'
                          }`}
                        >
                          Like {c.likesCount > 0 ? `(${c.likesCount})` : ''}
                        </button>
                        <span>·</span>
                        <button
                          onClick={() => {
                            setReplyingToId(replyingToId === c.id ? null : c.id);
                          }}
                          className="font-semibold text-zinc-600 dark:text-zinc-400 hover:underline cursor-pointer"
                        >
                          Reply
                        </button>
                        <span>·</span>
                        <span>{c.timestamp}</span>
                      </div>

                      {/* Nested Replies */}
                      {c.replies && c.replies.length > 0 && (
                        <div className="mt-2 pl-4 border-l-2 border-emerald-500/30 space-y-2">
                          {c.replies.map(r => (
                            <div key={r.id} className="flex items-start gap-2">
                              <img
                                src={r.author.avatar}
                                alt={r.author.name}
                                onClick={() => viewProfile(r.author)}
                                className="w-6 h-6 rounded-full object-cover shrink-0 cursor-pointer border border-emerald-600 mt-0.5"
                              />
                              <div className="flex-1">
                                <div className="inline-block bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/80 rounded-xl px-3 py-1.5 shadow-2xs">
                                  <span
                                    onClick={() => viewProfile(r.author)}
                                    className="font-bold text-[11px] text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer block"
                                  >
                                    {r.author.name}
                                  </span>
                                  <p className="text-xs text-zinc-800 dark:text-zinc-200 mt-0.5">
                                    {r.content}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2 text-[10px] text-zinc-500 mt-0.5 pl-2">
                                  <button
                                    onClick={() => likeComment(post.id, c.id, r.id)}
                                    className={`font-semibold ${
                                      r.userLiked
                                        ? 'text-emerald-600'
                                        : 'hover:underline text-zinc-600 dark:text-zinc-400'
                                    }`}
                                  >
                                    Like {r.likesCount > 0 ? `(${r.likesCount})` : ''}
                                  </button>
                                  <span>·</span>
                                  <span>{r.timestamp}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply Input Box */}
                      {replyingToId === c.id && (
                        <div className="mt-2 pl-4 flex items-center gap-2">
                          <img
                            src={currentUser.avatar}
                            alt={currentUser.name}
                            className="w-6 h-6 rounded-full object-cover border border-emerald-600 shrink-0"
                          />
                          <div className="flex-1 flex items-center bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full px-3 py-1">
                            <input
                              type="text"
                              value={replyText}
                              onChange={e => setReplyText(e.target.value)}
                              onKeyDown={e => {
                                if (e.key === 'Enter') handleSubmitReply(c.id);
                              }}
                              placeholder={`Reply to ${c.author.name.split(' ')[0]}...`}
                              className="bg-transparent border-none outline-hidden text-xs w-full text-zinc-800 dark:text-zinc-100 placeholder-zinc-400"
                            />
                            <button
                              onClick={() => handleSubmitReply(c.id)}
                              className="text-emerald-600 hover:text-emerald-700 p-1"
                            >
                              <Send className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* New Top-Level Comment Composer */}
          <div className="space-y-1.5 pt-1">
            {/* Attachment preview if selected */}
            {commentImage && (
              <div className="relative inline-block ml-10">
                <img
                  src={commentImage}
                  alt="Comment preview"
                  className="w-16 h-16 rounded-xl object-cover border border-emerald-500 shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => setCommentImage(null)}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-black/80 text-white flex items-center justify-center text-xs hover:bg-black"
                  title="Remove image"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            <form onSubmit={handleSubmitComment} className="flex items-center gap-2">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover border border-emerald-600 shrink-0"
              />

              {/* Hidden Comment File Input */}
              <input
                ref={commentFileInputRef}
                type="file"
                accept="image/*"
                onChange={handleCommentFileChange}
                className="hidden"
                aria-label="Attach photo to comment"
              />

              <div className="flex-1 flex items-center bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full px-3 py-1.5 focus-within:ring-2 focus-within:ring-emerald-500/50">
                <input
                  ref={commentInputRef}
                  type="text"
                  placeholder="Write a comment..."
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  className="bg-transparent border-none outline-hidden text-xs sm:text-sm w-full text-zinc-800 dark:text-zinc-100 placeholder-zinc-400"
                />

                {/* Attach File Button */}
                <button
                  type="button"
                  onClick={() => commentFileInputRef.current?.click()}
                  className={`p-1 rounded-full cursor-pointer transition-colors ${
                    commentImage ? 'text-emerald-600 font-bold' : 'text-zinc-400 hover:text-emerald-600'
                  }`}
                  title="Attach a photo from device"
                  aria-label="Attach photo from device"
                >
                  <Camera className="w-4 h-4" />
                </button>

                <button
                  type="submit"
                  disabled={!commentText.trim() && !commentImage}
                  className={`p-1.5 rounded-full transition-colors ${
                    commentText.trim() || commentImage
                      ? 'text-emerald-600 hover:text-emerald-700 cursor-pointer'
                      : 'text-zinc-300 dark:text-zinc-600 cursor-not-allowed'
                  }`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </article>
  );
};
