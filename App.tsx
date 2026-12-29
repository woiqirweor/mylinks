import { motion } from 'framer-motion';
import {
  Github,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  MessageCircle,
  Mail,
  Globe,
  Music,
  Send,
  ExternalLink
} from 'lucide-react';

// ============================================
// 🎨 НАСТРОЙТЕ СВОИ ДАННЫЕ ЗДЕСЬ
// ============================================

const PROFILE = {
  name: "Ваше Имя",
  username: "@yourusername",
  bio: "Разработчик • Дизайнер • Создатель контента",
  avatar: "https://api.dicebear.com/7.0/initials/svg?background=6366f1&color=fff&size=200&text=YN",
};

const SOCIAL_LINKS = [
  {
    icon: Github,
    label: "GitHub",
    description: "Мои проекты и репозитории",
    url: "https://github.com/yourusername",
    color: "#f0f6fc",
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    description: "Мысли и обновления",
    url: "https://twitter.com/yourusername",
    color: "#1DA1F2",
  },
  {
    icon: Instagram,
    label: "Instagram",
    description: "Фотографии и истории",
    url: "https://instagram.com/yourusername",
    color: "#E4405F",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    description: "Профессиональный профиль",
    url: "https://linkedin.com/in/yourusername",
    color: "#0A66C2",
  },
  {
    icon: Youtube,
    label: "YouTube",
    description: "Видео и туториалы",
    url: "https://youtube.com/@yourusername",
    color: "#FF0000",
  },
  {
    icon: Send,
    label: "Telegram",
    description: "Быстрая связь",
    url: "https://t.me/yourusername",
    color: "#26A5E4",
  },
  {
    icon: Music,
    label: "Spotify",
    description: "Моя музыка",
    url: "https://open.spotify.com/user/yourusername",
    color: "#1DB954",
  },
  {
    icon: Globe,
    label: "Веб-сайт",
    description: "Мой персональный сайт",
    url: "https://yourwebsite.com",
    color: "#a78bfa",
  },
  {
    icon: Mail,
    label: "Email",
    description: "hello@yourwebsite.com",
    url: "mailto:hello@yourwebsite.com",
    color: "#EA4335",
  },
];

// ============================================

function FloatingOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="bg-orb w-96 h-96 bg-indigo-600 top-[-10%] left-[-10%] animate-float" />
      <div className="bg-orb w-80 h-80 bg-purple-600 bottom-[-10%] right-[-10%] animate-float-delayed" />
      <div className="bg-orb w-64 h-64 bg-violet-500 top-[50%] left-[50%] animate-pulse-glow" />
    </div>
  );
}

function Avatar() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
      className="relative"
    >
      <div className="avatar-ring">
        <img
          src={PROFILE.avatar}
          alt={PROFILE.name}
          className="w-28 h-28 rounded-full bg-gray-900"
        />
      </div>
    </motion.div>
  );
}

function SocialButton({ link, index }: { link: typeof SOCIAL_LINKS[0]; index: number }) {
  const Icon = link.icon;

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.08, duration: 0.4 }}
      className="social-btn flex items-center gap-4 px-5 py-4 rounded-2xl group w-full"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${link.color}15` }}
      >
        <Icon size={22} style={{ color: link.color }} />
      </div>
      <div className="flex-1 text-left">
        <p className="text-white font-medium text-sm">{link.label}</p>
        <p className="text-gray-500 text-xs mt-0.5">{link.description}</p>
      </div>
      <ExternalLink
        size={16}
        className="text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
    </motion.a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 py-12">
      <FloatingOrbs />

      <div className="relative z-10 w-full max-w-md">
        <div className="glass-card rounded-3xl p-8 shadow-2xl">
          {/* Avatar */}
          <div className="flex justify-center mb-5">
            <Avatar />
          </div>

          {/* Profile Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <h1 className="text-2xl font-bold gradient-text mb-1">
              {PROFILE.name}
            </h1>
            <p className="text-gray-500 text-sm mb-2">{PROFILE.username}</p>
            <p className="text-gray-400 text-sm">{PROFILE.bio}</p>
          </motion.div>

          {/* Social Links */}
          <div className="space-y-3">
            {SOCIAL_LINKS.map((link, index) => (
              <SocialButton key={link.label} link={link} index={index} />
            ))}
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-center mt-8 pt-6 border-t border-white/5"
          >
            <p className="text-gray-600 text-xs">
              ✨ Все мои ссылки в одном месте
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
