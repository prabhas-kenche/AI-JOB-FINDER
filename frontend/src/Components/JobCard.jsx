function JobCard({
  job,
  isBookmarked = false,
  onBookmark,
}) {
  return (
    <div className="job-card">

      <div className="job-card-content">

        <h3>{job.title}</h3>

        <p className="company">
          {job.company}
        </p>

        {job.location && (
          <p>
            📍 {job.location}
          </p>
        )}

        {job.salary && (
          <p>
            💰 {job.salary}
          </p>
        )}

        {job.experience && (
          <p>
            👤 {job.experience}
          </p>
        )}

        {job.description && (
          <p className="job-description">
            {job.description}
          </p>
        )}

      </div>

      <div className="job-card-actions">

        <button
          className="view-job-button"
          type="button"
          onClick={() => {
            if (job.url) {
              window.open(
                job.url,
                "_blank",
                "noopener,noreferrer"
              );
            }
          }}
        >
          View Job
        </button>

        <button
          type="button"
          className={
            isBookmarked
              ? "bookmark-button bookmarked"
              : "bookmark-button"
          }
          onClick={() => onBookmark(job)}
        >
          {isBookmarked
            ? "🔖 Saved"
            : "🔖 Save Job"}
        </button>

      </div>

    </div>
  );
}

export default JobCard;