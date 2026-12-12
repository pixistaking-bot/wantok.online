import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  User,
  Post,
  Story,
  Group,
  MarketplaceItem,
  Notification,
  Message,
  ReactionType,
  MainTab,
} from '../types';
import {
  CURRENT_USER,
  MOCK_USERS,
  MOCK_POSTS,
  MOCK_STORIES,
  MOCK_GROUPS,
  MOCK_MARKETPLACE,
  MOCK_NOTIFICATIONS,
  INITIAL_MESSAGES,
} from '../data/mockData';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  updateDoc,
  onSnapshot,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  signInWithPopup,
  fbSignOut,
  onAuthStateChanged,
  handleFirestoreError,
  testFirebaseConnection,
  FirebaseUser,
} from '../firebase';

export interface WantokContextType {
  currentUser: User;
  users: User[];
  posts: Post[];
  stories: Story[];
  groups: Group[];
  marketplaceItems: MarketplaceItem[];
  notifications: Notification[];
  unreadNotifsCount: number;
  theme: 'light' | 'dark';
  themeMode: 'auto' | 'light' | 'dark';
  toggleTheme: () => void;
  activeTab: MainTab;
  setActiveTab: (tab: MainTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Firebase Auth & Cloud status
  firebaseUser: FirebaseUser | null;
  firebaseStatus: 'connected' | 'connecting' | 'offline';
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;

  // Profile
  selectedProfile: User;
  viewProfile: (user: User) => void;
  updateCurrentUser: (updates: Partial<User>) => void;
  switchUser: (userId: string) => void;

  // Post Actions
  createPost: (post: {
    content: string;
    images?: string[];
    privacy: 'public' | 'friends' | 'only_me';
    feeling?: { emoji: string; text: string };
    location?: string;
    gradientBg?: string;
    groupId?: string;
    groupName?: string;
  }) => void;
  deletePost: (postId: string) => void;
  reactToPost: (postId: string, reaction: ReactionType) => void;
  toggleSavePost: (postId: string) => void;
  addComment: (postId: string, content: string, parentCommentId?: string, image?: string) => void;
  likeComment: (postId: string, commentId: string, replyId?: string) => void;
  sharePost: (postId: string) => void;

  // Stories
  createStory: (mediaUrl: string, caption?: string) => void;
  activeStoryIndex: number | null;
  openStoryViewer: (index: number) => void;
  closeStoryViewer: () => void;

  // Groups
  toggleJoinGroup: (groupId: string) => void;
  createGroup: (group: Omit<Group, 'id' | 'membersCount' | 'isJoined'>) => void;
  selectedGroup: Group | null;
  setSelectedGroup: (group: Group | null) => void;

  // Marketplace
  addMarketplaceItem: (item: Omit<MarketplaceItem, 'id' | 'postedDate' | 'seller'>) => void;

  // Messenger / Chat
  activeChats: User[];
  openChat: (user: User) => void;
  closeChat: (userId: string) => void;
  chatMessages: Record<string, Message[]>;
  sendMessage: (userId: string, text: string, isSticker?: boolean) => void;

  // Friends
  friendRequests: User[];
  acceptFriendRequest: (userId: string) => void;
  declineFriendRequest: (userId: string) => void;
  toggleFriend: (userId: string) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Modals
  isCreatePostOpen: boolean;
  setIsCreatePostOpen: (open: boolean) => void;
  isCreateStoryOpen: boolean;
  setIsCreateStoryOpen: (open: boolean) => void;
  isCreateListingOpen: boolean;
  setIsCreateListingOpen: (open: boolean) => void;
  isCreateGroupOpen: boolean;
  setIsCreateGroupOpen: (open: boolean) => void;
  isEditProfileOpen: boolean;
  setIsEditProfileOpen: (open: boolean) => void;
}

const WantokContext = createContext<WantokContextType | undefined>(undefined);

export const WantokProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state with automatic OS preference detection ('auto' | 'light' | 'dark')
  const [themeMode, setThemeMode] = useState<'auto' | 'light' | 'dark'>(() => {
    const savedMode = localStorage.getItem('wantok_theme_mode');
    if (savedMode === 'auto' || savedMode === 'light' || savedMode === 'dark') {
      return savedMode;
    }
    return 'auto';
  });

  const [systemDark, setSystemDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches);
    };
    setSystemDark(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const theme: 'light' | 'dark' = themeMode === 'auto' ? (systemDark ? 'dark' : 'light') : themeMode;

  useEffect(() => {
    localStorage.setItem('wantok_theme_mode', themeMode);
    localStorage.setItem('wantok_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#09090b' : '#f4f4f5');
    }
  }, [theme, themeMode]);

  const toggleTheme = () => {
    setThemeMode(prev => {
      if (prev === 'auto') return 'light';
      if (prev === 'light') return 'dark';
      return 'auto';
    });
  };

  // Firebase Auth and Connection State
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [firebaseStatus, setFirebaseStatus] = useState<'connected' | 'connecting' | 'offline'>('connecting');

  // User state
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('wantok_current_user');
    return saved ? JSON.parse(saved) : CURRENT_USER;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('wantok_users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  const [selectedProfile, setSelectedProfile] = useState<User>(currentUser);

  // Posts state
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('wantok_posts');
    return saved ? JSON.parse(saved) : MOCK_POSTS;
  });

  // Stories
  const [stories, setStories] = useState<Story[]>(() => {
    const saved = localStorage.getItem('wantok_stories');
    return saved ? JSON.parse(saved) : MOCK_STORIES;
  });
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);

  // Groups
  const [groups, setGroups] = useState<Group[]>(() => {
    const saved = localStorage.getItem('wantok_groups');
    return saved ? JSON.parse(saved) : MOCK_GROUPS;
  });
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  // Marketplace
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>(() => {
    const saved = localStorage.getItem('wantok_marketplace');
    return saved ? JSON.parse(saved) : MOCK_MARKETPLACE;
  });

  // Notifications
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('wantok_notifications');
    return saved ? JSON.parse(saved) : MOCK_NOTIFICATIONS;
  });

  // Active Chats & Messages
  const [activeChats, setActiveChats] = useState<User[]>([]);
  const [chatMessages, setChatMessages] = useState<Record<string, Message[]>>(() => {
    const saved = localStorage.getItem('wantok_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  // Friend Requests (default to Tania Vagi)
  const [friendRequests, setFriendRequests] = useState<User[]>([MOCK_USERS[5]]);

  // Navigation & Search
  const [activeTab, setActiveTab] = useState<MainTab>('feed');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [isCreateStoryOpen, setIsCreateStoryOpen] = useState(false);
  const [isCreateListingOpen, setIsCreateListingOpen] = useState(false);
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  // Ref to track if mock data has already been seeded to Firestore
  const hasSeededRef = useRef(false);

  // 1. Firebase Initialization & Auth state listener
  useEffect(() => {
    let isMounted = true;

    // Test Firestore connection on boot
    testFirebaseConnection().then(connected => {
      if (isMounted) {
        setFirebaseStatus(connected ? 'connected' : 'offline');
      }
    });

    // Listen to Firebase Auth
    const unsubscribeAuth = onAuthStateChanged(auth, async (fbUser) => {
      if (!isMounted) return;
      setFirebaseUser(fbUser);

      if (fbUser) {
        // Authenticated user (Google or anonymous)
        const updatedUser: User = {
          ...currentUser,
          id: fbUser.uid,
          name: fbUser.displayName || currentUser.name,
          avatar: fbUser.photoURL || currentUser.avatar,
        };
        setCurrentUser(updatedUser);
        setSelectedProfile(prev => (prev.id === currentUser.id ? updatedUser : prev));

        // Save/Sync user profile doc in Firestore
        try {
          await setDoc(doc(db, 'users', fbUser.uid), {
            id: fbUser.uid,
            name: updatedUser.name,
            username: updatedUser.username,
            avatar: updatedUser.avatar,
            coverPhoto: updatedUser.coverPhoto,
            bio: updatedUser.bio,
            location: updatedUser.location,
            friendsCount: updatedUser.friendsCount,
            followersCount: updatedUser.followersCount,
            isOnline: true,
          }, { merge: true });
        } catch (err) {
          handleFirestoreError(err, 'syncUserProfile');
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribeAuth();
    };
  }, []);

  // 2. Real-time Firestore Sync for Posts
  useEffect(() => {
    const postsCol = collection(db, 'posts');
    const unsubscribePosts = onSnapshot(postsCol, (snapshot) => {
      if (!snapshot.empty) {
        const remotePosts: Post[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          remotePosts.push({
            id: docSnap.id,
            author: {
              id: data.authorId || 'steven_pari',
              name: data.authorName || 'Steven Pari',
              avatar: data.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
              username: data.authorUsername || 'stevenpari',
              coverPhoto: '',
              bio: '',
              location: '',
              joinedDate: '',
              friendsCount: 0,
              followersCount: 0,
              isOnline: true,
            },
            content: data.content || '',
            timestamp: data.timestamp || 'Just now',
            privacy: data.privacy || 'public',
            images: data.images || [],
            videoUrl: data.videoUrl,
            location: data.location,
            gradientBg: data.gradientBg,
            groupId: data.groupId,
            groupName: data.groupName,
            reactions: data.reactions || {
              like: data.likesCount || 0,
              love: 0,
              care: 0,
              haha: 0,
              wow: 0,
              sad: 0,
              angry: 0,
            },
            comments: data.comments || [],
            sharesCount: data.sharesCount || 0,
          });
        });

        // Merge remote posts with pre-existing mocks if any
        setPosts(prev => {
          const remoteIds = new Set(remotePosts.map(p => p.id));
          const localOnly = prev.filter(p => !remoteIds.has(p.id) && !p.id.startsWith('post_'));
          return [...remotePosts, ...localOnly];
        });
      } else if (!hasSeededRef.current && auth.currentUser) {
        // First time boot on clean Firestore database: seed the primary post to make it active
        hasSeededRef.current = true;
        const seedPost = MOCK_POSTS[0];
        const seedId = 'post_seed_' + Date.now();
        setDoc(doc(db, 'posts', seedId), {
          id: seedId,
          authorId: auth.currentUser.uid,
          authorName: seedPost.author.name,
          authorAvatar: seedPost.author.avatar,
          content: seedPost.content,
          timestamp: 'Just now',
          privacy: 'public',
          images: seedPost.images || [],
          likesCount: seedPost.reactions.like,
          commentsCount: seedPost.comments.length,
          sharesCount: seedPost.sharesCount,
          reactions: seedPost.reactions,
        }).catch(err => handleFirestoreError(err, 'seedInitialPost'));
      }
    }, (err) => {
      handleFirestoreError(err, 'listenPosts');
    });

    // 3. Real-time Firestore Sync for Marketplace
    const marketCol = collection(db, 'marketplace');
    const unsubscribeMarket = onSnapshot(marketCol, (snapshot) => {
      if (!snapshot.empty) {
        const remoteItems: MarketplaceItem[] = [];
        snapshot.forEach((docSnap) => {
          const d = docSnap.data();
          remoteItems.push({
            id: docSnap.id,
            title: d.title,
            price: d.price,
            currency: d.currency || 'PGK',
            category: d.category,
            condition: d.condition || 'Brand New',
            location: d.location || 'Port Moresby',
            description: d.description || '',
            image: d.image || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600',
            postedDate: d.postedDate || 'Just now',
            seller: {
              id: d.sellerId,
              name: d.sellerName || 'Wantok Seller',
              avatar: d.sellerAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
              username: 'seller',
              coverPhoto: '',
              bio: '',
              location: '',
              joinedDate: '',
              friendsCount: 0,
              followersCount: 0,
              isOnline: true,
            },
          });
        });
        setMarketplaceItems(prev => {
          const remoteIds = new Set(remoteItems.map(i => i.id));
          const localOnly = prev.filter(i => !remoteIds.has(i.id));
          return [...remoteItems, ...localOnly];
        });
      }
    }, (err) => {
      handleFirestoreError(err, 'listenMarketplace');
    });

    // 4. Real-time Firestore Sync for Stories
    const storiesCol = collection(db, 'stories');
    const unsubscribeStories = onSnapshot(storiesCol, (snapshot) => {
      if (!snapshot.empty) {
        const remoteStories: Story[] = [];
        snapshot.forEach(docSnap => {
          const d = docSnap.data();
          remoteStories.push({
            id: docSnap.id,
            author: {
              id: d.authorId,
              name: d.authorName || 'Wantok Friend',
              avatar: d.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
              username: 'user',
              coverPhoto: '',
              bio: '',
              location: '',
              joinedDate: '',
              friendsCount: 0,
              followersCount: 0,
              isOnline: true,
            },
            mediaUrl: d.mediaUrl,
            mediaType: d.mediaType || 'image',
            textCaption: d.textCaption,
            timestamp: d.timestamp || 'Just now',
            viewed: false,
          });
        });
        setStories(prev => {
          const remoteIds = new Set(remoteStories.map(s => s.id));
          const localOnly = prev.filter(s => !remoteIds.has(s.id));
          return [...remoteStories, ...localOnly];
        });
      }
    }, (err) => {
      handleFirestoreError(err, 'listenStories');
    });

    return () => {
      unsubscribePosts();
      unsubscribeMarket();
      unsubscribeStories();
    };
  }, []);

  // Sync state to localStorage for offline resilience
  useEffect(() => {
    localStorage.setItem('wantok_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('wantok_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('wantok_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('wantok_groups', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('wantok_marketplace', JSON.stringify(marketplaceItems));
  }, [marketplaceItems]);

  useEffect(() => {
    localStorage.setItem('wantok_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('wantok_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  // Firebase Auth Actions
  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      setFirebaseUser(user);
      const updated: User = {
        ...currentUser,
        id: user.uid,
        name: user.displayName || currentUser.name,
        avatar: user.photoURL || currentUser.avatar,
      };
      setCurrentUser(updated);
      setSelectedProfile(updated);

      // Save user to Firestore
      await setDoc(doc(db, 'users', user.uid), {
        id: user.uid,
        name: updated.name,
        username: updated.username,
        avatar: updated.avatar,
        coverPhoto: updated.coverPhoto,
        bio: updated.bio,
        location: updated.location,
        friendsCount: updated.friendsCount,
        followersCount: updated.followersCount,
        isOnline: true,
      }, { merge: true });

      // Add welcome notification
      setNotifications(prev => [
        {
          id: 'notif_auth_' + Date.now(),
          type: 'friend_req',
          sender: updated,
          text: `Welcome to Wantok, ${updated.name}! Connected to project wantok-c34dc.`,
          timestamp: 'Just now',
          isRead: false,
        },
        ...prev,
      ]);
    } catch (err) {
      handleFirestoreError(err, 'signInWithGoogle');
    }
  };

  const signOutUser = async () => {
    try {
      await fbSignOut(auth);
      setFirebaseUser(null);
    } catch (err) {
      handleFirestoreError(err, 'signOutUser');
    }
  };

  // Profile actions
  const viewProfile = (user: User) => {
    setSelectedProfile(user);
    setActiveTab('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateCurrentUser = (updates: Partial<User>) => {
    setCurrentUser(prev => {
      const updated = { ...prev, ...updates };
      if (selectedProfile.id === prev.id) {
        setSelectedProfile(updated);
      }

      // Persist to Firestore if user is authenticated
      if (auth.currentUser) {
        const uid = auth.currentUser.uid;
        setDoc(doc(db, 'users', uid), {
          id: uid,
          name: updated.name,
          username: updated.username,
          avatar: updated.avatar,
          coverPhoto: updated.coverPhoto,
          bio: updated.bio,
          location: updated.location,
          workplace: updated.workplace || '',
          education: updated.education || '',
          relationship: updated.relationship || '',
          friendsCount: updated.friendsCount,
          followersCount: updated.followersCount,
          isOnline: updated.isOnline,
        }, { merge: true }).catch(err => handleFirestoreError(err, 'updateUserDoc'));
      }

      return updated;
    });
  };

  const switchUser = (userId: string) => {
    const target = users.find(u => u.id === userId);
    if (target) {
      setCurrentUser(target);
      setSelectedProfile(target);
    }
  };

  // Post Actions
  const createPost = async (newPostData: {
    content: string;
    images?: string[];
    privacy: 'public' | 'friends' | 'only_me';
    feeling?: { emoji: string; text: string };
    location?: string;
    gradientBg?: string;
    groupId?: string;
    groupName?: string;
  }) => {
    const postId = 'post_' + Date.now();
    const activeAuthUid = auth.currentUser?.uid || currentUser.id;

    const newPost: Post = {
      id: postId,
      author: {
        ...currentUser,
        id: activeAuthUid,
      },
      content: newPostData.content,
      timestamp: 'Just now',
      privacy: newPostData.privacy,
      images: newPostData.images,
      feeling: newPostData.feeling,
      location: newPostData.location,
      gradientBg: newPostData.gradientBg,
      groupId: newPostData.groupId,
      groupName: newPostData.groupName,
      reactions: {
        like: 0,
        love: 0,
        care: 0,
        haha: 0,
        wow: 0,
        sad: 0,
        angry: 0,
      },
      comments: [],
      sharesCount: 0,
    };

    // Optimistic UI update
    setPosts(prev => [newPost, ...prev]);

    // Persist to Firestore if user is authenticated with Google
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'posts', postId), {
          id: postId,
          authorId: auth.currentUser.uid,
          authorName: currentUser.name,
          authorAvatar: currentUser.avatar,
          content: newPostData.content,
          timestamp: 'Just now',
          privacy: newPostData.privacy,
          images: newPostData.images || [],
          location: newPostData.location || '',
          gradientBg: newPostData.gradientBg || '',
          groupId: newPostData.groupId || '',
          groupName: newPostData.groupName || '',
          likesCount: 0,
          commentsCount: 0,
          sharesCount: 0,
          reactions: newPost.reactions,
        });
      } catch (err) {
        handleFirestoreError(err, 'createPostFirestore');
      }
    }
  };

  const deletePost = async (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
    if (auth.currentUser) {
      try {
        await deleteDoc(doc(db, 'posts', postId));
      } catch (err) {
        handleFirestoreError(err, 'deletePostFirestore');
      }
    }
  };

  const reactToPost = async (postId: string, reaction: ReactionType) => {
    let finalReactions: Record<ReactionType, number> | null = null;

    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        const currentReaction = post.userReaction;
        const newReactions = { ...post.reactions };

        if (currentReaction === reaction) {
          // Toggle off
          newReactions[reaction] = Math.max(0, newReactions[reaction] - 1);
          finalReactions = newReactions;
          return {
            ...post,
            userReaction: undefined,
            reactions: newReactions,
          };
        }

        // Remove old reaction if existed
        if (currentReaction) {
          newReactions[currentReaction] = Math.max(0, newReactions[currentReaction] - 1);
        }
        // Add new reaction
        newReactions[reaction] = (newReactions[reaction] || 0) + 1;
        finalReactions = newReactions;

        return {
          ...post,
          userReaction: reaction,
          reactions: newReactions,
        };
      })
    );

    if (finalReactions && auth.currentUser) {
      try {
        const totalLikes = Object.values(finalReactions as Record<ReactionType, number>).reduce((a, b) => a + b, 0);
        await updateDoc(doc(db, 'posts', postId), {
          reactions: finalReactions,
          likesCount: totalLikes,
        });
      } catch (err) {
        handleFirestoreError(err, 'reactToPostFirestore');
      }
    }
  };

  const toggleSavePost = (postId: string) => {
    setPosts(prev =>
      prev.map(p => (p.id === postId ? { ...p, isSaved: !p.isSaved } : p))
    );
  };

  const addComment = async (postId: string, content: string, parentCommentId?: string, image?: string) => {
    if (!content.trim() && !image) return;

    const commentId = 'comment_' + Date.now();
    const activeAuthUid = auth.currentUser?.uid || currentUser.id;

    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;

        if (parentCommentId) {
          // Add nested reply
          const newReply = {
            id: 'reply_' + Date.now(),
            author: currentUser,
            content,
            timestamp: 'Just now',
            likesCount: 0,
            userLiked: false,
          };
          const updatedComments = post.comments.map(c => {
            if (c.id === parentCommentId) {
              return {
                ...c,
                replies: [...(c.replies || []), newReply],
              };
            }
            return c;
          });
          return { ...post, comments: updatedComments };
        } else {
          // Top-level comment
          const newComment = {
            id: commentId,
            author: currentUser,
            content,
            timestamp: 'Just now',
            likesCount: 0,
            userLiked: false,
            image,
            replies: [],
          };
          return { ...post, comments: [...post.comments, newComment] };
        }
      })
    );

    // Save comment to Firestore subcollection if authenticated
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'posts', postId, 'comments', commentId), {
          id: commentId,
          postId,
          authorId: auth.currentUser.uid,
          authorName: currentUser.name,
          authorAvatar: currentUser.avatar,
          content,
          image: image || '',
          timestamp: 'Just now',
          likesCount: 0,
        });

        // Update parent post comment count
        const post = posts.find(p => p.id === postId);
        const newCount = (post?.comments.length || 0) + 1;
        await updateDoc(doc(db, 'posts', postId), {
          commentsCount: newCount,
        });
      } catch (err) {
        handleFirestoreError(err, 'addCommentFirestore');
      }
    }
  };

  const likeComment = (postId: string, commentId: string, replyId?: string) => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        const updatedComments = post.comments.map(c => {
          if (replyId && c.id === commentId && c.replies) {
            const updatedReplies = c.replies.map(r => {
              if (r.id === replyId) {
                const liked = !r.userLiked;
                return {
                  ...r,
                  userLiked: liked,
                  likesCount: liked ? r.likesCount + 1 : Math.max(0, r.likesCount - 1),
                };
              }
              return r;
            });
            return { ...c, replies: updatedReplies };
          }
          if (c.id === commentId && !replyId) {
            const liked = !c.userLiked;
            return {
              ...c,
              userLiked: liked,
              likesCount: liked ? c.likesCount + 1 : Math.max(0, c.likesCount - 1),
            };
          }
          return c;
        });
        return { ...post, comments: updatedComments };
      })
    );
  };

  const sharePost = async (postId: string) => {
    let newShares = 0;
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          newShares = p.sharesCount + 1;
          return { ...p, sharesCount: newShares };
        }
        return p;
      })
    );

    if (auth.currentUser) {
      try {
        await updateDoc(doc(db, 'posts', postId), {
          sharesCount: newShares,
        });
      } catch (err) {
        handleFirestoreError(err, 'sharePostFirestore');
      }
    }
  };

  // Stories
  const createStory = async (mediaUrl: string, caption?: string) => {
    const storyId = 'story_' + Date.now();
    const activeAuthUid = auth.currentUser?.uid || currentUser.id;

    const newStory: Story = {
      id: storyId,
      author: currentUser,
      mediaUrl,
      mediaType: 'image',
      timestamp: 'Just now',
      textCaption: caption,
      viewed: false,
    };
    setStories(prev => [newStory, ...prev]);

    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'stories', storyId), {
          id: storyId,
          authorId: auth.currentUser.uid,
          authorName: currentUser.name,
          authorAvatar: currentUser.avatar,
          mediaUrl,
          mediaType: 'image',
          textCaption: caption || '',
          timestamp: 'Just now',
        });
      } catch (err) {
        handleFirestoreError(err, 'createStoryFirestore');
      }
    }
  };

  const openStoryViewer = (index: number) => {
    setActiveStoryIndex(index);
    if (stories[index]) {
      setStories(prev =>
        prev.map((s, idx) => (idx === index ? { ...s, viewed: true } : s))
      );
    }
  };

  const closeStoryViewer = () => {
    setActiveStoryIndex(null);
  };

  // Groups
  const toggleJoinGroup = (groupId: string) => {
    setGroups(prev =>
      prev.map(g => {
        if (g.id !== groupId) return g;
        const joined = !g.isJoined;
        return {
          ...g,
          isJoined: joined,
          membersCount: joined ? g.membersCount + 1 : g.membersCount - 1,
        };
      })
    );
  };

  const createGroup = async (data: Omit<Group, 'id' | 'membersCount' | 'isJoined'>) => {
    const groupId = 'group_' + Date.now();
    const activeAuthUid = auth.currentUser?.uid || currentUser.id;

    const newGroup: Group = {
      ...data,
      id: groupId,
      membersCount: 1,
      isJoined: true,
    };
    setGroups(prev => [newGroup, ...prev]);

    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'groups', groupId), {
          id: groupId,
          ownerId: auth.currentUser.uid,
          name: data.name,
          category: data.category,
          description: data.description || '',
          coverPhoto: data.coverPhoto || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1000',
          membersCount: 1,
          isPrivate: data.isPrivate || false,
        });
      } catch (err) {
        handleFirestoreError(err, 'createGroupFirestore');
      }
    }
  };

  // Marketplace
  const addMarketplaceItem = async (itemData: Omit<MarketplaceItem, 'id' | 'postedDate' | 'seller'>) => {
    const itemId = 'item_' + Date.now();
    const activeAuthUid = auth.currentUser?.uid || currentUser.id;

    const newItem: MarketplaceItem = {
      ...itemData,
      id: itemId,
      postedDate: 'Just now',
      seller: currentUser,
    };
    setMarketplaceItems(prev => [newItem, ...prev]);

    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'marketplace', itemId), {
          id: itemId,
          sellerId: auth.currentUser.uid,
          sellerName: currentUser.name,
          sellerAvatar: currentUser.avatar,
          title: itemData.title,
          price: Number(itemData.price),
          currency: itemData.currency || 'PGK',
          category: itemData.category,
          condition: itemData.condition || 'Brand New',
          location: itemData.location || 'Port Moresby',
          description: itemData.description || '',
          image: itemData.image || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600',
          postedDate: 'Just now',
        });
      } catch (err) {
        handleFirestoreError(err, 'addMarketplaceItemFirestore');
      }
    }
  };

  // Chats
  const openChat = (user: User) => {
    if (user.id === currentUser.id) return;
    setActiveChats(prev => {
      if (prev.find(u => u.id === user.id)) return prev;
      return [...prev.slice(-2), user];
    });
  };

  const closeChat = (userId: string) => {
    setActiveChats(prev => prev.filter(u => u.id !== userId));
  };

  const sendMessage = (userId: string, text: string, isSticker?: boolean) => {
    const newMsg: Message = {
      id: 'msg_' + Date.now(),
      senderId: currentUser.id,
      text,
      timestamp: 'Just now',
      isRead: true,
      isSticker,
    };

    setChatMessages(prev => ({
      ...prev,
      [userId]: [...(prev[userId] || []), newMsg],
    }));

    // Auto friendly reply simulation after 1.5s
    setTimeout(() => {
      const partner = users.find(u => u.id === userId);
      if (!partner) return;

      const automatedReplies = [
        `Thanks for reaching out! Wantok power! 🌿✨`,
        `Got your message! Let's talk more soon.`,
        `Sounds awesome! Keep me posted! 👍`,
        `100% agreed! Great seeing you on Wantok today.`,
      ];
      const randomReply = automatedReplies[Math.floor(Math.random() * automatedReplies.length)];

      const replyMsg: Message = {
        id: 'msg_reply_' + Date.now(),
        senderId: userId,
        text: randomReply,
        timestamp: 'Just now',
        isRead: false,
      };

      setChatMessages(curr => ({
        ...curr,
        [userId]: [...(curr[userId] || []), replyMsg],
      }));
    }, 1500);
  };

  // Friends
  const acceptFriendRequest = (userId: string) => {
    const req = friendRequests.find(u => u.id === userId);
    if (!req) return;
    setFriendRequests(prev => prev.filter(u => u.id !== userId));
    updateCurrentUser({ friendsCount: currentUser.friendsCount + 1 });
  };

  const declineFriendRequest = (userId: string) => {
    setFriendRequests(prev => prev.filter(u => u.id !== userId));
  };

  const toggleFriend = (userId: string) => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id !== userId) return u;
        return {
          ...u,
          mutualFriends: (u.mutualFriends || 0) + 1,
        };
      })
    );
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const unreadNotifsCount = notifications.filter(n => !n.isRead).length;

  return (
    <WantokContext.Provider
      value={{
        currentUser,
        users,
        posts,
        stories,
        groups,
        marketplaceItems,
        notifications,
        unreadNotifsCount,
        theme,
        themeMode,
        toggleTheme,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        firebaseUser,
        firebaseStatus,
        signInWithGoogle,
        signOutUser,
        selectedProfile,
        viewProfile,
        updateCurrentUser,
        switchUser,
        createPost,
        deletePost,
        reactToPost,
        toggleSavePost,
        addComment,
        likeComment,
        sharePost,
        createStory,
        activeStoryIndex,
        openStoryViewer,
        closeStoryViewer,
        toggleJoinGroup,
        createGroup,
        selectedGroup,
        setSelectedGroup,
        addMarketplaceItem,
        activeChats,
        openChat,
        closeChat,
        chatMessages,
        sendMessage,
        friendRequests,
        acceptFriendRequest,
        declineFriendRequest,
        toggleFriend,
        markNotificationRead,
        markAllNotificationsRead,
        isCreatePostOpen,
        setIsCreatePostOpen,
        isCreateStoryOpen,
        setIsCreateStoryOpen,
        isCreateListingOpen,
        setIsCreateListingOpen,
        isCreateGroupOpen,
        setIsCreateGroupOpen,
        isEditProfileOpen,
        setIsEditProfileOpen,
      }}
    >
      {children}
    </WantokContext.Provider>
  );
};

export const useWantok = () => {
  const context = useContext(WantokContext);
  if (!context) {
    throw new Error('useWantok must be used within a WantokProvider');
  }
  return context;
};
