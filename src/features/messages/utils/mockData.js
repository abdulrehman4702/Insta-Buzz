export const mockConversations = [
  {
    id: 1,
    user: {
      username: 'sarah_travels',
      name: 'Sarah Johnson',
      avatar: null,
    },
    lastMessage: {
      text: 'That photo was amazing!',
      timestamp: '2m ago',
      unread: true,
    },
    online: true,
  },
  {
    id: 2,
    user: {
      username: 'mike_wilson',
      name: 'Mike Wilson',
      avatar: null,
    },
    lastMessage: {
      text: 'Thanks for the suggestion 👍',
      timestamp: '1h ago',
      unread: false,
    },
    online: false,
  },
  {
    id: 3,
    user: {
      username: 'emma_jones',
      name: 'Emma Jones',
      avatar: null,
    },
    lastMessage: {
      text: 'Let me know when you\'re free',
      timestamp: '3h ago',
      unread: true,
    },
    online: true,
  },
  {
    id: 4,
    user: {
      username: 'david_brown',
      name: 'David Brown',
      avatar: null,
    },
    lastMessage: {
      text: 'See you tomorrow!',
      timestamp: '1d ago',
      unread: false,
    },
    online: false,
  },
  {
    id: 5,
    user: {
      username: 'lisa_davis',
      name: 'Lisa Davis',
      avatar: null,
    },
    lastMessage: {
      text: 'Great meeting you!',
      timestamp: '2d ago',
      unread: false,
    },
    online: false,
  },
];

export const mockMessages = {
  sarah_travels: [
    {
      id: 1,
      senderId: 'sarah_travels',
      text: 'Hey! How are you doing?',
      timestamp: '10:30 AM',
      isSent: false,
    },
    {
      id: 2,
      senderId: 'johndoe',
      text: 'Hi Sarah! I\'m doing great, thanks for asking!',
      timestamp: '10:32 AM',
      isSent: true,
    },
    {
      id: 3,
      senderId: 'sarah_travels',
      text: 'I saw your latest photo. It\'s stunning!',
      timestamp: '10:33 AM',
      isSent: false,
    },
    {
      id: 4,
      senderId: 'johndoe',
      text: 'Thank you so much! I spent a lot of time on that shot',
      timestamp: '10:35 AM',
      isSent: true,
    },
    {
      id: 5,
      senderId: 'sarah_travels',
      text: 'That photo was amazing!',
      timestamp: '10:38 AM',
      isSent: false,
    },
  ],
  mike_wilson: [
    {
      id: 1,
      senderId: 'johndoe',
      text: 'Hey Mike! Did you check out that camera I recommended?',
      timestamp: 'Yesterday',
      isSent: true,
    },
    {
      id: 2,
      senderId: 'mike_wilson',
      text: 'Yes! I ordered it yesterday',
      timestamp: 'Yesterday',
      isSent: false,
    },
    {
      id: 3,
      senderId: 'mike_wilson',
      text: 'Thanks for the suggestion 👍',
      timestamp: '9:15 AM',
      isSent: false,
    },
  ],
  emma_jones: [
    {
      id: 1,
      senderId: 'emma_jones',
      text: 'Hey! Want to collaborate on a photo shoot?',
      timestamp: '8:00 AM',
      isSent: false,
    },
    {
      id: 2,
      senderId: 'johndoe',
      text: 'That sounds great! When are you thinking?',
      timestamp: '8:15 AM',
      isSent: true,
    },
    {
      id: 3,
      senderId: 'emma_jones',
      text: 'Let me know when you\'re free',
      timestamp: '8:20 AM',
      isSent: false,
    },
  ],
};

