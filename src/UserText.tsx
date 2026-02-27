import { motion } from "framer-motion";

interface UserMessage {
  id: string;
  username: string;
  text: string;
}

interface UserMessagesPageProps {
  messages?: UserMessage[];
}

//const UserMessagesPage: React.FC<UserMessagesPageProps> = ({ messages }) =>
export  default function UserText({ messages }: UserMessagesPageProps) {
  // Dummy data if no messages provided
  const defaultMessages: UserMessage[] = [
    {
      id: '1',
      username: 'user1',
      text: 'Just finished setting up my new development environment. Everything is running smoothly now!',
    },
    // {
    //   id: '2',
    //   username: 'user2',
    //   text: 'Has anyone tried the new React 19 features yet? The compiler optimizations look really promising.',
    // },
    // {
    //   id: '3',
    //   username: 'user3',
    //   text: 'Thanks for the help with the TypeScript configuration yesterday. The project builds much faster now.',
    // },
    // {
    //   id: '4',
    //   username: 'user4',
    //   text: 'I\'ve been working on optimizing our CI/CD pipeline. Managed to reduce build times by 40%!',
    // },
    // {
    //   id: '5',
    //   username: 'user5',
    //   text: 'Quick reminder: Team meeting scheduled for tomorrow at 10 AM. Please review the agenda beforehand.',
    // },
    // {
    //   id: '6',
    //   username: 'user6',
    //   text: 'The new design system components are ready for testing. Check out the Storybook documentation.',
    // }
  ];

  const displayMessages = messages || defaultMessages;

  // Generate a consistent color for each user based on their username
  const getUserColor = (username: string): string => {
    const colors = [
      'bg-blue-100 text-blue-700',
      'bg-purple-100 text-purple-700',
      'bg-green-100 text-green-700',
      'bg-orange-100 text-orange-700',
      'bg-pink-100 text-pink-700',
      'bg-indigo-100 text-indigo-700',
      'bg-teal-100 text-teal-700',
      'bg-red-100 text-red-700'
    ];
    
    // Simple hash function to get consistent color for username
    let hash = 0;
    for (let i = 0; i < username.length; i++) {
      hash = username.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Messages Grid */}
        <div className="space-y-4 mt-15">
          {displayMessages.map((message) => (
            <div
              key={message.id}
              className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-200"
            >
              <div className="flex items-start gap-4">
                {/* User Avatar */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-semibold ${getUserColor(
                    message.username
                  )}`}
                >
                  {message.username.slice(0,1).toUpperCase()}
                </div>

                {/* Message Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {message.username}
                    </h3>
                  </div>
                  {/*<p className="text-gray-700 leading-relaxed">{message.text}</p>*/}
                  <p className="text-gray-700 leading-relaxed">
                    {message.text.split(" ").map((word, index) => (
                        <motion.span
                        key={index}
                        initial={{ opacity: 0, x: 5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.075 }}
                        className="inline-block mr-1"
                        >
                        {word}
                        </motion.span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {displayMessages.length === 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center mt-15">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Waiting for audio...
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};