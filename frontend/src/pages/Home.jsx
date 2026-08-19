import { useState } from "react";

import ApplicantForm from "../components/ApplicantForm";
import JobCard from "../components/JobCard";
import Loading from "../components/Loading";

function Home() {
  const [recommendedJobs, setRecommendedJobs] = useState([]);

  const [loading, setLoading] = useState(false);

  const handleApplicantSubmit = (formData) => {
    console.log(
      "Job search preferences:",
      formData
    );

    /*
      BACKEND INTEGRATION WILL GO HERE.

      The backend will receive:

      {
        education,
        branch,
        skills,
        experience,
        yearOfPassout,
        location,
        salary
      }

      Backend will find matching jobs
      and return them.

      Example later:

      const response = await fetch(...);

      const jobs = await response.json();

      setRecommendedJobs(jobs);
    */

    setLoading(true);

    // No static jobs.
    // Backend integration will populate this later.
  };

  return (
    <main className="home-page">

      <section className="hero-section">

        <div className="hero-badge">
          AI POWERED JOB MATCHING
        </div>

        <h1>
          Find jobs that
          <span> fit you.</span>
        </h1>

        <p>
          Tell us about your education, skills and
          preferences to discover suitable job
          opportunities in the market.
        </p>

      </section>

      <ApplicantForm
        onSubmit={handleApplicantSubmit}
      />

      {loading && (
        <Loading />
      )}

      {!loading &&
        recommendedJobs.length > 0 && (
          <section className="recommended-jobs">

            <div className="recommended-header">

              <div>
                <span className="section-label">
                  AI MATCHES
                </span>

                <h2>
                  Jobs recommended for you
                </h2>
              </div>

              <p>
                Based on your preferences
              </p>

            </div>

            <div className="jobs-list">

              {recommendedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                />
              ))}

            </div>

          </section>
        )}

    </main>
  );
}

export default Home;