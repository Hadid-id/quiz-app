import { NAV_ITEMS } from '../data/mockData';
import { DolanLogoIcon, NavIcon } from './Icons';

export default function Sidebar({ activeTab, onSelectTab, teacher }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="brand-row" onClick={() => onSelectTab('beranda')} role="button" tabIndex={0}>
          <DolanLogoIcon size={34} />
          <span className="brand-name">DOLAN</span>
        </div>

        <nav className="sidebar-nav" aria-label="Menu utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectTab(item.id)}
              >
                <NavIcon id={item.id} active={isActive} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="profile-card" onClick={() => onSelectTab('pengaturan')} role="button" tabIndex={0}>
        {teacher.avatarUrl ? (
          <img src={teacher.avatarUrl} alt={teacher.name} className="profile-avatar-img" />
        ) : (
          <div className="profile-avatar">{teacher.initials}</div>
        )}
        <div className="profile-name">{teacher.name}</div>
        <div className="profile-meta">
          {teacher.subject} · {teacher.school.split(' ')[0]}
          <br />
          {teacher.school.split(' ').slice(1).join(' ')}
        </div>
      </div>
    </aside>
  );
}
