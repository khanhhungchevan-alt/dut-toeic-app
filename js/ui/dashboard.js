import { getActiveTarget, evaluateDutReadiness, formatCountdown } from '../core/scoring.js';
import { getRoadmapSummary } from '../data/roadmap.js';
import { renderRoadmapView } from './roadmap.js';

export function renderDashboardView(ctx) {
  const { state, scores, queueItems, ui, esc } = ctx;
  const homeTab = ui.homeTab || 'overview';
  const roadmapSummary = getRoadmapSummary(state.progress.roadmapDone || {});

  const switcherHtml = `
    <div class="seg-scroll">
      <div class="seg-bar" role="tablist" aria-label="Tổng quan và Lộ trình 12 tuần">
        <button type="button" class="seg-btn ${homeTab === 'overview' ? 'is-active' : ''}" data-action="home-tab" data-tab="overview">Tổng quan</button>
        <button type="button" class="seg-btn ${homeTab === 'roadmap' ? 'is-active' : ''}" data-action="home-tab" data-tab="roadmap">Lộ trình 12 tuần (${roadmapSummary.completedDays}/${roadmapSummary.totalDays})</button>
      </div>
    </div>
  `;

  if (homeTab === 'roadmap') {
    return `
      <div class="stack-lg">
        ${switcherHtml}
        ${renderRoadmapView(ctx)}
      </div>
    `;
  }

  const target = getActiveTarget(state.profile);
  const readiness = evaluateDutReadiness(scores, target);
  const countdown = formatCountdown(state.profile.examDate);
  const pendingCount = queueItems.filter((q) => q.status === 'pending').length;
  const errorCount = (state.progress.errorIds || []).length;
  const dailyDone = state.progress.dailyDone || {};
  const masteredCount = Object.values(state.progress.srs || {}).filter((c) => c.status === 'mastered').length;
  const lrAnswered = Object.keys(state.progress.lrAnswers || {}).length;
  const nextDay = roadmapSummary.currentDay;

  const missions = [
    {
      key: 'vocab',
      title: 'Ôn 5 từ vựng Flashcard SRS',
      sub: `Đã thuộc ${masteredCount}/60 từ cốt lõi`,
      done: Boolean(dailyDone.vocab),
      go: 'vocab'
    },
    {
      key: 'lr',
      title: 'Làm 4 câu Nghe hoặc Đọc',
      sub: `Đã luyện ${lrAnswered}/50 câu có sẵn`,
      done: Boolean(dailyDone.lr),
      go: 'practice',
      subTab: 'listening'
    },
    {
      key: 'sw',
      title: 'Luyện 1 bài Nói hoặc Viết',
      sub: 'Bấm giờ ETS + chấm Offline / AI',
      done: Boolean(dailyDone.sw),
      go: 'practice',
      subTab: 'speaking'
    }
  ];

  const completedMissions = missions.filter((m) => m.done).length;
  const lastTest = (state.progress.miniTestHistory || [])[0] || null;

  return `
    <div class="stack-lg">
      ${switcherHtml}

      <section class="card-hero" aria-label="Tiến độ chuẩn đầu ra ĐH Bách khoa Đà Nẵng">
        <div class="row-between" style="flex-wrap:wrap;gap:12px;">
          <div class="stack-sm" style="gap:3px;">
            <span class="muted-hero">Mục tiêu ra trường • ĐH Bách khoa Đà Nẵng</span>
            <h1 style="color:#FFFFFF;font-size:1.3rem;">${esc(target.name)}</h1>
          </div>
          <div class="track-switch" role="group" aria-label="Chọn hệ đào tạo">
            <button type="button" data-action="set-track" data-track="dai_tra" class="${state.profile.track === 'dai_tra' ? 'is-active' : ''}">
              Đại trà • B1
            </button>
            <button type="button" data-action="set-track" data-track="clc" class="${state.profile.track === 'clc' ? 'is-active' : ''}">
              CLC • B2
            </button>
          </div>
        </div>

        <div class="readiness-grid">
          <div class="readiness-tile">
            <div class="row-between">
              <span class="r-label">Nghe + Đọc</span>
              <span class="tag" style="background:rgba(255,255,255,0.2);color:#FFFFFF;">${readiness.skills.lr.pct}%</span>
            </div>
            <div class="r-val tabular">${readiness.lrTotal}<span> / ${readiness.lrTarget}</span></div>
            <div class="progress-track on-hero">
              <div class="progress-fill ${readiness.skills.lr.passed ? 'is-ok' : 'is-gold'}" style="width:${readiness.skills.lr.pct}%"></div>
            </div>
            <span class="r-gap">${readiness.skills.lr.passed ? 'Đạt chuẩn mục tiêu' : `Còn thiếu ${readiness.skills.lr.gap} điểm (Nghe ${scores.listening} • Đọc ${scores.reading})`}</span>
          </div>

          <div class="readiness-tile">
            <div class="row-between">
              <span class="r-label">Nói (Speaking)</span>
              <span class="tag" style="background:rgba(255,255,255,0.2);color:#FFFFFF;">${readiness.skills.speaking.pct}%</span>
            </div>
            <div class="r-val tabular">${readiness.skills.speaking.score}<span> / ${readiness.skills.speaking.target}</span></div>
            <div class="progress-track on-hero">
              <div class="progress-fill ${readiness.skills.speaking.passed ? 'is-ok' : 'is-gold'}" style="width:${readiness.skills.speaking.pct}%"></div>
            </div>
            <span class="r-gap">${readiness.skills.speaking.passed ? 'Đạt chuẩn mục tiêu' : `Còn thiếu ${readiness.skills.speaking.gap} điểm`}</span>
          </div>

          <div class="readiness-tile">
            <div class="row-between">
              <span class="r-label">Viết (Writing)</span>
              <span class="tag" style="background:rgba(255,255,255,0.2);color:#FFFFFF;">${readiness.skills.writing.pct}%</span>
            </div>
            <div class="r-val tabular">${readiness.skills.writing.score}<span> / ${readiness.skills.writing.target}</span></div>
            <div class="progress-track on-hero">
              <div class="progress-fill ${readiness.skills.writing.passed ? 'is-ok' : 'is-gold'}" style="width:${readiness.skills.writing.pct}%"></div>
            </div>
            <span class="r-gap">${readiness.skills.writing.passed ? 'Đạt chuẩn mục tiêu' : `Còn thiếu ${readiness.skills.writing.gap} điểm`}</span>
          </div>
        </div>

        <div class="row-between mt-3" style="flex-wrap:wrap;gap:8px;">
          <span class="muted-hero">
            ${readiness.allPassed
              ? 'Xuất sắc! Điểm ước lượng hiện đã đạt đủ 3 nhóm kỹ năng đầu ra.'
              : `Gợi ý ưu tiên hôm nay: đẩy mạnh <strong>${esc(readiness.nextFocus.label)}</strong>.`}
          </span>
          <button type="button" class="btn btn-hero btn-sm" data-action="nav" data-view="practice" data-sub="minitest">
            Làm Mini-Test ngay
          </button>
        </div>
      </section>

      <section class="card roadmap-spotlight stack" aria-label="Bài tiếp theo trong lộ trình mất gốc">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div class="row-wrap">
            <span class="tag tag-navy">Lộ trình mất gốc • Tuần ${nextDay.week}</span>
            <span class="tag tag-speak">~${nextDay.minutes} phút</span>
          </div>
          <span class="text-xs fw-700 text-muted tabular">${roadmapSummary.completedDays}/${roadmapSummary.totalDays} ngày (${roadmapSummary.pct}%)</span>
        </div>
        <div>
          <h2>${roadmapSummary.allCompleted ? 'Đã hoàn thành cả 60 buổi!' : `Bài tiếp theo: Ngày ${nextDay.dayNumber} — ${esc(nextDay.title)}`}</h2>
          <p class="text-xs text-sec mt-1">${esc(nextDay.tasks[0] || '')}</p>
        </div>
        <div class="progress-track" style="height:6px;">
          <div class="progress-fill ${roadmapSummary.allCompleted ? 'is-ok' : ''}" style="width:${roadmapSummary.pct}%"></div>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn btn-primary btn-sm" data-action="home-tab" data-tab="roadmap">
            ${roadmapSummary.allCompleted ? 'Xem lại lộ trình' : `Bắt đầu Ngày ${nextDay.dayNumber}`}
          </button>
          <button type="button" class="btn btn-sm" data-action="home-tab" data-tab="roadmap">Xem cả 12 tuần</button>
        </div>
      </section>

      ${pendingCount > 0 ? `
      <div class="banner banner-info">
        <div>
          <strong>${pendingCount} bài Offline đang chờ Gia sư AI chấm</strong>
          <div class="text-xs text-sec">${ctx.isOnline ? 'Bạn đang Online — có thể bấm chấm loạt bài ngay.' : 'Sẽ sẵn sàng chấm ngay khi bạn kết nối mạng.'}</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-action="nav" data-view="tutor">Mở Hàng đợi AI</button>
      </div>` : ''}

      <section class="grid-4" aria-label="Thống kê nhanh">
        <button type="button" class="stat-tile" data-action="nav" data-view="settings">
          <span class="stat-lbl">Chuỗi ngày học</span>
          <span class="stat-val tabular">${state.progress.streak || 1} ngày</span>
          <small>Duy trì mỗi ngày 15 phút</small>
        </button>
        <button type="button" class="stat-tile" data-action="nav" data-view="settings">
          <span class="stat-lbl">Đếm ngược ngày thi</span>
          <span class="stat-val tabular" style="font-size:1.12rem;">${countdown.hasDate ? esc(countdown.label) : 'Chưa đặt'}</span>
          <small>${countdown.hasDate ? esc(state.profile.examDate) : 'Chạm để đặt lịch thi'}</small>
        </button>
        <button type="button" class="stat-tile" data-action="nav" data-view="practice" data-sub="errors">
          <span class="stat-lbl">Sổ lỗi sai</span>
          <span class="stat-val tabular ${errorCount > 0 ? 'text-err' : 'text-ok'}">${errorCount} câu</span>
          <small>${errorCount > 0 ? 'Cày lại để gỡ điểm yếu' : 'Chưa có câu sai tồn đọng'}</small>
        </button>
        <button type="button" class="stat-tile" data-action="nav" data-view="vocab">
          <span class="stat-lbl">Từ vựng đã thuộc</span>
          <span class="stat-val tabular">${masteredCount}<span style="font-size:0.85rem;color:var(--ink-muted);font-weight:600;">/60</span></span>
          <small>Ôn ngắt quãng SRS</small>
        </button>
      </section>

      <section class="grid-2">
        <div class="card stack">
          <div class="row-between">
            <div>
              <h2>Nhiệm vụ 15 phút hôm nay</h2>
              <small>Hoàn thành ${completedMissions}/3 mục tiêu để giữ đà học</small>
            </div>
            <span class="tag ${completedMissions === 3 ? 'tag-ok' : 'tag-navy'} tabular">${completedMissions}/3</span>
          </div>
          <div class="stack-sm">
            ${missions.map((m) => `
              <button type="button" class="mission-item ${m.done ? 'is-done' : ''}" data-action="nav" data-view="${m.go}" ${m.subTab ? `data-sub="${m.subTab}"` : ''}>
                <div class="row" style="min-width:0;">
                  <span class="mission-check">${m.done ? '✓' : ''}</span>
                  <div style="min-width:0;">
                    <div class="fw-600 text-sm">${esc(m.title)}</div>
                    <div class="text-xs text-muted">${esc(m.sub)}</div>
                  </div>
                </div>
                <span class="text-xs fw-600" style="color:var(--dut-navy);flex-shrink:0;">${m.done ? 'Xem lại' : 'Bắt đầu →'}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="card stack">
          <h2>Luyện nhanh theo từng kỹ năng</h2>
          <div class="grid-2" style="gap:8px;">
            <button type="button" class="btn btn-block" style="justify-content:flex-start;border-color:rgba(3,105,161,0.28);background:var(--skill-listen-soft);color:var(--skill-listen);" data-action="nav" data-view="practice" data-sub="listening">
              Nghe (Part 1–4)
            </button>
            <button type="button" class="btn btn-block" style="justify-content:flex-start;border-color:rgba(15,118,110,0.28);background:var(--skill-read-soft);color:var(--skill-read);" data-action="nav" data-view="practice" data-sub="reading">
              Đọc (Part 5–7)
            </button>
            <button type="button" class="btn btn-block" style="justify-content:flex-start;border-color:rgba(180,83,9,0.28);background:var(--skill-speak-soft);color:var(--skill-speak);" data-action="nav" data-view="practice" data-sub="speaking">
              Nói (Q1–11)
            </button>
            <button type="button" class="btn btn-block" style="justify-content:flex-start;border-color:rgba(190,18,60,0.28);background:var(--skill-write-soft);color:var(--skill-write);" data-action="nav" data-view="practice" data-sub="writing">
              Viết (Q1–8)
            </button>
          </div>
          ${lastTest ? `
            <div class="surface-note row-between" style="flex-wrap:wrap;gap:6px;">
              <span>Mini-Test gần nhất: <strong class="tabular">${lastTest.totalScore}/990</strong> (${lastTest.passed ? 'Đạt mục tiêu L&R' : 'Chưa đạt'})</span>
              <span class="text-xs text-muted">${esc(lastTest.dateLabel)}</span>
            </div>
          ` : `
            <div class="surface-note">
              Làm thử <strong>Mini-Test 16 câu</strong> (8 Nghe + 8 Đọc) để đo điểm nền đầu vào ngay hôm nay.
            </div>
          `}
        </div>
      </section>
    </div>
  `;
}
