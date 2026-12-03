export default function RecentImport({ importTask, onCancelImport, onRetryImport }) {
  const isCancelled = importTask.status === 'cancelled';

  return (
    <section className="import-section" aria-label="Impor terakhir">
      <h2 className="import-heading">Impor terakhir</h2>

      <div className="import-card">
        <div className="import-file-group">
          <div className="csv-badge">CSV</div>
          <span className="import-filename">{importTask.fileName}</span>
        </div>

        <div className="import-progress-group">
          <div className="import-progress-label">
            {isCancelled
              ? `Dibatalkan · ${importTask.importedCount} dari ${importTask.totalCount} soal`
              : `${importTask.percentage}% · ${importTask.importedCount} dari ${importTask.totalCount} soal`}
          </div>
          <div className="import-progress-track">
            <div
              className="import-progress-fill"
              style={{
                width: `${importTask.percentage}%`,
                backgroundColor: isCancelled ? '#94A3B8' : '#2557F5',
              }}
            />
          </div>
        </div>

        {isCancelled ? (
          <button type="button" className="import-retry-btn" onClick={onRetryImport}>
            Lanjut
          </button>
        ) : (
          <button type="button" className="import-cancel-btn" onClick={onCancelImport}>
            Batal
          </button>
        )}
      </div>
    </section>
  );
}
