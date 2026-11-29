
import React from "react";

const PersonalProgressAnalysis = ({
  challenges = [],
  progress = {},
  completed = {},
}) => {
  const totalChallenges = challenges.length;

  const completedChallenges = challenges.filter(
    (challenge) => completed[challenge.id]
  ).length;

  const totalSteps = challenges.reduce(
    (sum, challenge) => sum + (challenge.steps?.length || 0),
    0
  );

  const completedSteps = challenges.reduce(
    (sum, challenge) => {
      if (completed[challenge.id]) {
        return sum + (challenge.steps?.length || 0);
      }

      return sum + Math.min(
        progress[challenge.id] || 0,
        challenge.steps?.length || 0
      );
    },
    0
  );

  const completionRate =
    totalChallenges > 0
      ? Math.round((completedChallenges / totalChallenges) * 100)
      : 0;

  const stepRate =
    totalSteps > 0
      ? Math.round((completedSteps / totalSteps) * 100)
      : 0;

  const difficultyStats = ["Easy", "Medium", "Hard"].map((difficulty) => {
    const filtered = challenges.filter(
      (challenge) =>
        challenge.difficulty?.toLowerCase() === difficulty.toLowerCase()
    );

    const done = filtered.filter(
      (challenge) => completed[challenge.id]
    ).length;

    return {
      name: difficulty,
      total: filtered.length,
      completed: done,
    };
  });

  const activeChallenges = challenges.filter(
    (challenge) =>
      !completed[challenge.id] && (progress[challenge.id] || 0) > 0
  ).length;

  return (
    <section className="mx-3 my-5 rounded-xl border border-surface-3 bg-surface-1 overflow-hidden">
      <div className="px-5 py-4 border-b border-surface-3">
        <h2 className="text-lg font-semibold text-primary">
          Personal Progress Analysis
        </h2>
        <p className="mt-1 text-sm text-secondary">
          Track your Git learning journey and achievements.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4">
        <div className="rounded-lg bg-surface-2 p-3">
          <p className="text-xs text-secondary">Total Challenges</p>
          <p className="text-2xl font-bold text-primary">
            {totalChallenges}
          </p>
        </div>

        <div className="rounded-lg bg-surface-2 p-3">
          <p className="text-xs text-secondary">Completed</p>
          <p className="text-2xl font-bold text-primary">
            {completedChallenges}
          </p>
        </div>

        <div className="rounded-lg bg-surface-2 p-3">
          <p className="text-xs text-secondary">In Progress</p>
          <p className="text-2xl font-bold text-primary">
            {activeChallenges}
          </p>
        </div>

        <div className="rounded-lg bg-surface-2 p-3">
          <p className="text-xs text-secondary">Completion Rate</p>
          <p className="text-2xl font-bold text-primary">
            {completionRate}%
          </p>
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-secondary">Overall step progress</span>
          <span className="font-semibold text-primary">{stepRate}%</span>
        </div>

        <div className="h-2 rounded-full bg-surface-3 overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${stepRate}%` }}
          />
        </div>

        <p className="mt-2 text-xs text-secondary">
          {completedSteps} of {totalSteps} challenge steps completed.
        </p>
      </div>

      <div className="px-5 pb-5">
        <h3 className="text-sm font-semibold text-primary mb-3">
          Difficulty-wise performance
        </h3>

        <div className="space-y-3">
          {difficultyStats.map((item) => {
            const rate =
              item.total > 0
                ? Math.round((item.completed / item.total) * 100)
                : 0;

            return (
              <div key={item.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-secondary">{item.name}</span>
                  <span className="text-primary">
                    {item.completed}/{item.total}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-surface-3 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${rate}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PersonalProgressAnalysis;
