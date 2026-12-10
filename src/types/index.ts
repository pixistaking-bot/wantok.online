export type ReactionType = 'like' | 'love' | 'care' | 'haha' | 'wow' | 'sad' | 'angry';

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  coverPhoto: string;
  bio: string;
  location: string;
  workplace?: string;
  education?: string;
  relationship?: string;
  joinedDate: string;
  friendsCount: number;
  followersCount: number;
  isOnline: boolean;
  mutualFriends?: number;
  statusText?: string;
}

export interface CommentReply {
  id: string;
  author: User;
  content: string;
  timestamp: string;
  likesCount: number;
  userLiked?: boolean;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  timestamp: string;
  likesCount: number;
  userLiked?: boolean;
  image?: string;
  replies?: CommentReply[];
}

export interface Post {
  id: string;
  author: User;
  content: string;
  timestamp: string;
  privacy: 'public' | 'friends' | 'only_me';
  images?: string[];
  videoUrl?: string;
  videoDuration?: string;
  location?: string;
  feeling?: {
    emoji: string;
    text: string;
  };
  taggedUsers?: string[];
  reactions: Record<ReactionType, number>;
  userReaction?: ReactionType;
  comments: Comment[];
  sharesCount: number;
  isSaved?: boolean;
  groupId?: string;
  groupName?: string;
  gradientBg?: string; // Facebook colorful text backgrounds
}

export interface Story {
  id: string;
  author: User;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  timestamp: string;
  textCaption?: string;
  viewed?: boolean;
}

export interface Group {
  id: string;
  name: string;
  category: string;
  coverPhoto: string;
  membersCount: number;
  isPrivate: boolean;
  description: string;
  isJoined: boolean;
  location?: string;
  avatar?: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  category: string;
  image: string;
  seller: User;
  condition: 'Brand New' | 'Used - Like New' | 'Used - Good' | 'Used - Fair';
  description: string;
  postedDate: string;
  isSold?: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'friend_req' | 'group' | 'birthday' | 'share';
  sender: User;
  text: string;
  timestamp: string;
  isRead: boolean;
  targetId?: string;
  image?: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
  image?: string;
  isSticker?: boolean;
}

export interface ChatSession {
  id: string;
  participant: User;
  messages: Message[];
  isMinimized: boolean;
}

export type MainTab = 'feed' | 'watch' | 'marketplace' | 'groups' | 'profile' | 'saved' | 'friends' | 'dashboard';
