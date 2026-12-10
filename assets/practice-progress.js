"use strict";

const PracticeProgress = (() => {
  function due(practice, today = new Date().setHours(0,0,0,0)) {
    return !!practice?.finished && !practice.recall && practice.finished < today;
  }

  // Home can search all grades; a classroom or notebook supplies just its own exams.
  function next(entries, preferredGrade) {
    const today = new Date().setHours(0,0,0,0);
    const pending = [];
    for (const [key, exam] of entries) {
      const match = /^exam\.(\d+)\.(\d+)$/.exec(key);
      if (!match || !exam) continue;
      for (const attempt of exam.history) {
        const p = attempt.practice;
        if (!p?.started) continue;
        const recall = due(p,today);
        if (!p.finished || recall) pending.push({grade:+match[1], stage:+match[2], attempt, recall});
      }
    }
    pending.sort((a,b) => Number(b.recall) - Number(a.recall) ||
      Number(b.grade === preferredGrade) - Number(a.grade === preferredGrade) ||
      a.attempt.practice.started - b.attempt.practice.started || a.stage - b.stage);
    return pending[0];
  }
  return {due, next};
})();
