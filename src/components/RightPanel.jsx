import {
  ArrowRightIcon,
  CheckIcon,
  MonitorIcon,
  PlayFilledIcon,
  WarningTriangleIcon,
} from './Icons';

function NotificationIcon({ type }) {
  if (type === 'success') {
    return (
      <div className="notif-icon-box" style={{ backgroundColor: '#DDF7EF' }}>
        <CheckIcon size={16} color="#0F9D7A" />
      </div>
    );
  }
  if (type === 'warning') {
    return (
      <div className="notif-icon-box" style={{ backgroundColor: '#FCEFD8' }}>
        <WarningTriangleIcon size={16} color="#9A5114" />
      </div>
    );
  }
  return (
    <div className="notif-icon-box" style={{ backgroundColor: '#E9EEFC' }}>
      <MonitorIcon size={16} color="#2557F5" />
    </div>
  );
}

export default function RightPanel({
  notifications,
  tip,
  invites,
  onNextTip,
  onAcceptInvite,
  onNavigate,
}) {
  return (
    <aside className="right-panel" aria-label="Panel informasi">
      {/* Notifikasi */}
      <div className="panel-section">
        <div className="panel-section-header">
          <h2 className="panel-section-title">Notifikasi</h2>
          <button
            type="button"
            className="panel-arrow-btn"
            aria-label="Lihat semua notifikasi"
            onClick={() => onNavigate('laporan')}
          >
            <ArrowRightIcon size={14} color="#2557F5" />
          </button>
        </div>

        <div className="notif-list">
          {notifications.map((item) => (
            <div key={item.id} className="notif-item">
              <NotificationIcon type={item.type} />
              <div className="notif-text">
                <div className="notif-title">{item.title}</div>
                <div className="notif-subtitle">{item.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel-divider" />

      {/* Tips hari ini */}
      <div className="panel-section">
        <div className="panel-section-header">
          <h2 className="panel-section-title">Tips hari ini</h2>
          <button
            type="button"
            className="panel-arrow-btn"
            aria-label="Tips berikutnya"
            onClick={onNextTip}
          >
            <ArrowRightIcon size={14} color="#2557F5" />
          </button>
        </div>

        <div className="tip-card">
          <div className="tip-icon-box">
            <PlayFilledIcon size={15} color="#1A1F2E" />
          </div>
          <div className="tip-content">
            <div className="tip-title">{tip.title}</div>
            <p className="tip-desc">{tip.description}</p>
          </div>
        </div>
      </div>

      <div className="panel-divider" />

      {/* Ajakan berbagi soal */}
      <div className="panel-section">
        <div className="panel-section-header">
          <h2 className="panel-section-title">Ajakan berbagi soal</h2>
          <button
            type="button"
            className="panel-arrow-btn"
            aria-label="Lihat semua ajakan"
            onClick={() => onNavigate('bank-soal')}
          >
            <ArrowRightIcon size={14} color="#2557F5" />
          </button>
        </div>

        <div className="invite-list">
          {invites.map((inv) => (
            <div key={inv.id} className="invite-card">
              <div className="invite-avatar" style={{ backgroundColor: inv.avatarBg }}>
                {inv.initials}
              </div>
              <div className="invite-content">
                <div className="invite-sender">{inv.sender}</div>
                <p className="invite-message">{inv.message}</p>
                <button
                  type="button"
                  className={`invite-accept-btn ${inv.accepted ? 'is-accepted' : ''}`}
                  onClick={() => onAcceptInvite(inv.id)}
                  disabled={inv.accepted}
                >
                  {inv.accepted ? 'Diterima' : 'Terima'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
