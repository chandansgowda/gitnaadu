
import { useMemo } from "react";
import { Trophy, Target, CircleCheck, Clock } from "lucide-react";

const LEVELS = [
    {
        id: "beginner",
        label: "Beginner",
        color: "emerald",
        bar: "bg-emerald-500",
        text: "text-emerald-400",
    },
    {
        id: "intermediate",
        label: "Intermediate",
        color: "blue",
        bar: "bg-blue-500",
        text: "text-blue-400",
    },
    {
        id: "advanced",
        label: "Advanced",
        color: "rose",
        bar: "bg-rose-500",
        text: "text-rose-400",
    },
];

export const ProgressAnalyzer = ({ challenges = [], completed = {} }) => {
    const stats = useMemo(() => {
        const total = challenges.length;

        const completedCount = challenges.filter(
            (challenge) => completed?.[challenge.id]
        ).length;

        const remaining = total - completedCount;

        const levels = LEVELS.map((level) => {
            const items = challenges.filter(
                (challenge) => challenge.difficulty === level.id
            );

            const done = items.filter(
                (challenge) => completed?.[challenge.id]
            ).length;

            return {
                ...level,
                total: items.length,
                done,
                percentage: items.length
                    ? Math.round((done / items.length) * 100)
                    : 0,
            };
        });

        const percentage = total
            ? Math.round((completedCount / total) * 100)
            : 0;

        const nextLevel = levels.find(
            (level) => level.total > 0 && level.done < level.total
        );

        return {
            total,
            completedCount,
            remaining,
            percentage,
            levels,
            nextLevel,
        };
    }, [challenges, completed]);

    return (
        <section
            className="mx-3 my-3 p-4 rounded-lg border border-surface-3 bg-surface-2/40"
            data-testid="progress-analyzer"
        >
            <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-yellow" />
                <h3 className="font-bold text-sm text-white">
                    Progress Analyzer
                </h3>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="p-3 rounded-md bg-surface-2 border border-surface-3">
                    <Trophy className="w-4 h-4 text-yellow mb-2" />
                    <p className="text-xl font-black text-white">
                        {stats.total}
                    </p>
                    <p className="text-[10px] text-zinc-400">Total</p>
                </div>

                <div className="p-3 rounded-md bg-surface-2 border border-surface-3">
                    <CircleCheck className="w-4 h-4 text-emerald-400 mb-2" />
                    <p className="text-xl font-black text-emerald-400">
                        {stats.completedCount}
                    </p>
                    <p className="text-[10px] text-zinc-400">Completed</p>
                </div>

                <div className="p-3 rounded-md bg-surface-2 border border-surface-3">
                    <Clock className="w-4 h-4 text-yellow mb-2" />
                    <p className="text-xl font-black text-white">
                        {stats.remaining}
                    </p>
                    <p className="text-[10px] text-zinc-400">Remaining</p>
                </div>
            </div>

            <div className="mb-4">
                <div className="flex justify-between text-xs mb-2">
                    <span className="text-zinc-300 font-semibold">
                        Overall Completion
                    </span>
                    <span className="text-yellow font-bold">
                        {stats.percentage}%
                    </span>
                </div>

                <div className="h-2 rounded-full bg-surface-3 overflow-hidden">
                    <div
                        className="h-full bg-yellow rounded-full transition-all duration-500"
                        style={{ width: `${stats.percentage}%` }}
                    />
                </div>
            </div>

            <div className="space-y-3">
                <p className="text-xs font-bold text-zinc-300">
                    Difficulty-wise Progress
                </p>

                {stats.levels.map((level) => (
                    <div key={level.id}>
                        <div className="flex justify-between text-[11px] mb-1">
                            <span className={level.text}>
                                {level.label}
                            </span>
                            <span className="text-zinc-400">
                                {level.done}/{level.total}
                            </span>
                        </div>

                        <div className="h-1.5 rounded-full bg-surface-3 overflow-hidden">
                            <div
                                className={`h-full ${level.bar} rounded-full transition-all duration-500`}
                                style={{ width: `${level.percentage}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 p-3 rounded-md border border-surface-3 bg-surface-2">
    <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
        Next Recommended Level
    </p>

    <p
        className={`font-bold text-sm ${
            stats.nextLevel?.text || "text-emerald-400"
        }`}
    >
        {stats.nextLevel
            ? `Continue with ${stats.nextLevel.label} challenges`
            : "All challenges completed!"}
    </p>

            </div>
        </section>
    );
};
