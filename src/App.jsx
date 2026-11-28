import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Clapperboard,
  Compass,
  Heart,
  House,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Moon,
  PlusSquare,
  Search,
  Send,
  Sun,
} from 'lucide-react';

import portrait from '../media/images/insta.jpg';


// عناصر القائمة الجانبية والسفلية
const navigation = [
  { label: 'الصفحة الرئيسية', icon: House },
  { label: 'بحث', icon: Search },
  { label: 'استكشاف', icon: Compass },
  { label: 'ريلز', icon: Clapperboard },
  { label: 'الرسائل', icon: Send, badge: '2' },
  { label: 'الإشعارات', icon: Heart },
  { label: 'إنشاء', icon: PlusSquare },
  { label: 'ملف شخصي', avatar: true },
];

// أسماء القصص
const stories = ['you', 'ahmed', 'sara', 'lina', 'ali', 'noor'];

// الحسابات المقترحة
const suggestions = [
  { username: 'ahmed_99', detail: 'متابع جديد' },
  { username: 'noor_10', detail: 'يتابعك' },
  { username: 'lina.daily', detail: 'مقترح لك' },

];

// زر تغيير المظهر: فاتح أو داكن
function ThemeButton({ theme, onToggle, compact = false }) {
  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const label = theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن';

  return (
    <button
      aria-label={`تفعيل ${label}`}
      className={compact ? 'mobile-theme-button' : 'nav-item theme-toggle'}
      onClick={onToggle}
      title={`تفعيل ${label}`}
      type="button"
    >
      <ThemeIcon className={compact ? '' : 'nav-icon'} size={24} />
      {!compact && <span className="nav-label">{label}</span>}
    </button>
  );
}

// القائمة الجانبية في الشاشات الكبيرة
function Sidebar({ activeItem, onNavigate, theme, onToggleTheme }) {
  return (
    <aside className="sidebar">
      <a className="wordmark" href="#home" aria-label="Instagram">
        Instagram
      </a>

      <ThemeButton onToggle={onToggleTheme} theme={theme} />

      <nav className="navigation" aria-label="القائمة الرئيسية">
        {navigation.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeItem === item.label;

          return (
            <button
              className={`nav-item ${isActive ? 'is-active' : ''}`}
              key={item.label}
              onClick={() => onNavigate(item.label)}
              type="button"
            >
              {item.avatar ? (
                <img className="nav-avatar" src={portrait} alt="" />
              ) : (
                <span className="nav-icon-wrap">
                  <IconComponent className="nav-icon" size={25} />
                  {item.badge && (
                    <span className="message-badge">{item.badge}</span>
                  )}
                </span>
              )}

              <span className="nav-label">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <button className="nav-item more-item" type="button">
        <Menu className="nav-icon" size={25} />
        <span className="nav-label">المزيد</span>
      </button>
    </aside>
  );
}

// شريط القصص أعلى المنشورات
function Stories() {
  return (
    <section className="stories" aria-label="القصص">
      {stories.map((story, index) => (
        <button className="story" key={story} type="button">
          <span className={`story-ring ${index === 0 ? 'own-story' : ''}`}>
            <img src={portrait} alt="" />
          </span>
          <span className="story-name">{story}</span>
        </button>
      ))}
    </section>
  );
}

// منشور واحد: الإعجاب والحفظ والتعليقات
function Post() {
  
  const [saved, setSaved] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
const [name, setName] = useState([
  { id: 1, FirstName: 'shahd_21y', city: 'Tripoli, Libya', liked: false },
  { id: 2, FirstName: 'ali', city: 'bani walid, Libya', liked: false },
  { id: 3, FirstName: 'ahmed', city: 'tarhona, Libya', liked: false },
  { id: 4, FirstName: 'noor', city: 'banighzy, Libya', liked: false },
]);
  // إضافة تعليق جديد
  function addComment(event) {
    event.preventDefault();

    const commentText = comment.trim();
    if (!commentText) return;

    setComments((currentComments) => [...currentComments, commentText]);
    setComment('');
    setShowComments(true);
  }

  // تبديل حالة الإعجاب
function toggleLike(id) {
  setName(
    name.map((s) =>
      s.id === id
        ? { ...s, liked: !s.liked }
        : s
    )
  );
}

  // تبديل حالة الحفظ
  function toggleSave() {
    setSaved((currentSaved) => !currentSaved);
  }

  // إظهار التعليقات أو إخفاؤها
  function toggleComments() {
    setShowComments((currentValue) => !currentValue);
  }

  return (
  <>
  { name.map(s=> 
  <article className="post" key={s.id}>
      <header className="post-header" >
        <img className="avatar" src={portrait} alt="" />

        <div className="post-author">
          <strong>{s.FirstName}</strong>
          <span>{s.city}</span>
        </div>

        <button
          className="icon-button post-menu"
          type="button"
          aria-label="المزيد"
        >
          <MoreHorizontal size={23} />
        </button>
      </header>

      <img className="post-image" src={portrait} alt="صورة من يوم جميل" />

      <div className="post-content">
        <div className="post-actions">
          <div className="action-group">
            {/* زر الإعجاب */}
            <button
              aria-label={s.liked ? 'إلغاء الإعجاب' : 'أعجبني'}
              aria-pressed={s.liked}
              className={s.liked ? 'icon-button liked' : 'icon-button'}
              onClick={()=>toggleLike(s.id)}
              type="button"
            >
              <Heart size={25} />
            </button>

            {/* زر عرض التعليقات */}
            <button
              aria-label="عرض التعليقات"
              aria-pressed={showComments}
              className="icon-button"
              onClick={toggleComments}
              type="button"
            >
              <MessageCircle size={25} />
            </button>

            {/* زر المشاركة - الواجهة فقط حالياً */}
            <button
              aria-label="مشاركة"
              className="icon-button"
              type="button"
            >
              <Send size={25} />
            </button>
          </div>

          {/* زر حفظ المنشور */}
          <button
            aria-label={saved ? 'إزالة من المحفوظات' : 'حفظ'}
            aria-pressed={saved}
            className={saved ? 'icon-button saved' : 'icon-button'}
            onClick={toggleSave}
            type="button"
          >
            <Bookmark size={25} />
          </button>
        </div>

        <p className="likes">{s.liked ? '101' : '100'} إعجاب</p>

        <p className="caption">
          <strong>shahd_21y</strong>
          <span>يوم جميل 😍☀️</span>
        </p>

        {/* عرض التعليقات الموجودة */}
        {comments.length > 0 && (
          <div className={`comments ${showComments ? 'comments-open' : ''}`}>
            {comments.map((commentText, index) => (
              <p className="comment" key={`${commentText}-${index}`}>
                <strong>you</strong> {commentText}
              </p>
            ))}
          </div>
        )}

        {/* نموذج كتابة تعليق */}
        {showComments && (
          <form className="comment-form" onSubmit={addComment}>
            <input
              aria-label="أضف تعليقًا"
              onChange={(event) => setComment(event.target.value)}
              placeholder="أضف تعليقًا..."
              value={comment}
            />
            <button disabled={!comment.trim()} type="submit">
              نشر
            </button>
          </form>
        )}

        <p className="post-time">قبل ساعتين</p>
      </div>
    </article>
    )}
  
  </>
  );
}

// الحسابات المقترحة وزر المتابعة
function Suggestions() {
  const [followed, setFollowed] = useState([]);

  function toggleFollow(username) {
    setFollowed((currentFollowed) => {
      const isAlreadyFollowed = currentFollowed.includes(username);

      if (isAlreadyFollowed) {
        return currentFollowed.filter((name) => name !== username);
      }

      return [...currentFollowed, username];
    });
  }

  return (
    <aside className="suggestions">
      <div className="profile-switch">
        <img className="avatar profile-avatar" src={portrait} alt="" />

        <div className="profile-copy">
          <strong>shahd_21y</strong>
          <span>𝐒𝐡𝐚𝐡𝐝 ✰</span>
        </div>

        <button className="text-button" type="button">
          تبديل
        </button>
      </div>

      <div className="suggestions-heading">
        <h2>اقتراحات لك</h2>
        <button type="button">عرض الكل</button>
      </div>

      <div className="suggestion-list">
        {suggestions.map((suggestion) => {
          const isFollowed = followed.includes(suggestion.username);

          return (
            <div className="suggestion" key={suggestion.username}>
              <img className="avatar suggestion-avatar" src={portrait} alt="" />

              <div className="suggestion-copy">
                <strong>{suggestion.username}</strong>
                <span>{suggestion.detail}</span>
              </div>

              <button
                className={`text-button ${isFollowed ? 'following' : ''}`}
                onClick={() => toggleFollow(suggestion.username)}
                type="button"
              >
                {isFollowed ? 'تتابعه' : 'متابعة'}
              </button>
            </div>
          );
        })}
      </div>

      <p className="footer-note">
        حول · المساعدة · الصحافة · API · الوظائف · الخصوصية
      </p>
      <p className="copyright">© 2025 INSTAGRAM FROM META</p>
    </aside>
  );
}

// التطبيق الرئيسي
export default function App() {
  const [activeItem, setActiveItem] = useState('الصفحة الرئيسية');
  const [theme, setTheme] = useState('dark');

  // تحديث سمة الصفحة عندما يتغير الوضع
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === 'dark' ? 'light' : 'dark',
    );
  }

  return (
    <div className="instagram-app" id="home">
      <Sidebar
        activeItem={activeItem}
        onNavigate={setActiveItem}
        onToggleTheme={toggleTheme}
        theme={theme}
      />

      <main className="feed">
        <Stories />
        <Post />
      </main>

      <Suggestions />

      {/* شريط التنقل في الهاتف */}
      <nav className="mobile-navigation" aria-label="القائمة الرئيسية">
        {navigation.slice(0, 5).map((item) => {
          const IconComponent = item.icon;
          const isActive = activeItem === item.label;

          return (
            <button
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={isActive ? 'is-active' : ''}
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              type="button"
            >
              {item.avatar ? (
                <img className="mobile-avatar" src={portrait} alt="" />
              ) : (
                <IconComponent size={25} />
              )}
            </button>
          );
        })}

        <ThemeButton compact onToggle={toggleTheme} theme={theme} />
      </nav>
    </div>
  );
}
