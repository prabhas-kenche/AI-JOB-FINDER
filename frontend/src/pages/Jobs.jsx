import { useEffect, useState } from "react";

import JobCard from "../components/JobCard";

function Jobs() {
  const [bookmarkedJobs, setBookmarkedJobs] =
    useState([]);

  useEffect(() => {
    const savedJobs =
      JSON.parse(
        localStorage.getItem("bookmarkedJobs")
      ) || [];

    setBookmarkedJobs(savedJobs);
  }, []);

  const handleBookmark = (job) => {
    setBookmarkedJobs((previous) => {

      const alreadyExists = previous.some(
        (item) => item.id === job.id
      );

      let updatedJobs;

      if (alreadyExists) {
        updatedJobs = previous.filter(
          (item) => item.id !== job.id
        );
      } else {
        updatedJobs = [...previous, job];
      }

      localStorage.setItem(
        "bookmarkedJobs",
        JSON.stringify(updatedJobs)
      );

      return updatedJobs;
    });
  };

  return (
    <main className="jobs-page">

      <section className="jobs-header">

        <span className="section-label">
          SAVED JOBS
        </span>

        <h1>
          Your Bookmarked Jobs
        </h1>

        <p>
          Jobs you've saved to check later.
        </p>

      </section>

      {bookmarkedJobs.length === 0 ? (

        <div className="empty-jobs">

          <div className="empty-jobs-icon">
            🔖
          </div>

          <h2>
            No saved jobs yet
          </h2>

          <p>
            Find jobs on the Home page and
            bookmark the ones you want to
            come back to later.
          </p>

        </div>

      ) : (

        <div className="jobs-list">

          {bookmarkedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isBookmarked={true}
              onBookmark={handleBookmark}
            />
          ))}

        </div>

      )}

    </main>
  );
}

export default Jobs;