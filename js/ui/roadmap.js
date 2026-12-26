import { ROADMAP_PHASES, ROADMAP_DAYS, getRoadmapSummary } from '../data/roadmap.js';

export function renderRoadmapView(ctx) {
  const { state, ui, esc } = ctx;
  const doneMap = state.progress.roadmapDone || {};
  const summary = getRoadmapSummary(doneMap);
  const activePhaseId = ui.roadmapPhase || summary.currentPhaseId;
  const activePhase = ROADMAP_PHASES.find((p) => p.id === activePhaseId) || ROADMAP_PHASES[0];
  const cur = summary.currentDay;
  const curDone = Boolean(doneMap[cur.id]);

  return `
    <div class="stack-lg">
      <section class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div>
            <h2>Lộ trình 12 tuần: Mất gốc → Ra trường</h2>
            <small>60 buổi học nhẹ (15–38 phút/buổi), chia nhỏ từng bước để không bị ngợp.</small>
          </div>
          <span class="tag ${summary.allCompleted ? 'tag-ok' : 'tag-navy'} tabular">${summary.completedDays}/${summary.totalDays} ngày (${summary.pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${summary.allCompleted ? 'is-ok' : ''}" style="width:${summary.pct}%"></div>
        </div>
        ${state.profile.track === 'clc' ? `
          <div class="surface-note text-xs">
            <strong>Lưu ý hệ CLC (B2 – 600):</strong> Hãy đi vững toàn bộ 12 tuần nền này trước, sau đó tăng cường luyện lại tốc độ nghe <code>1.15x</code>, đọc nhanh Part 7 và viết bài luận Q8 đạt 300+ từ nhờ AI chấm kỹ để vượt mốc 600 / 160 / 150.
          </div>
        ` : ''}
      </section>

      <section class="card roadmap-spotlight stack" aria-label="Bài học tiếp theo hôm nay">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div class="row-wrap">
            <span class="tag tag-navy">Tuần ${cur.week} • Ngày ${cur.dayNumber}/60</span>
            <span class="tag tag-speak">~${cur.minutes} phút</span>
          </div>
          ${summary.allCompleted ? `<span class="tag tag-ok">Đã xong hết lộ trình!</span>` : `<span class="tag tag-warn">Bài hôm nay</span>`}
        </div>
        <div>
          <h3>${esc(cur.title)}</h3>
          <p class="text-xs text-sec mt-1"><strong>Mẹo nhỏ:</strong> ${esc(cur.tip)}</p>
        </div>
        <ol class="guide-steps">
          ${cur.tasks.map((t) => `<li>${esc(t)}</li>`).join('')}
        </ol>
        <div class="row-wrap">
          ${(cur.actions || []).map((a) => `
            <button
              type="button"
              class="btn btn-soft btn-sm"
              data-action="roadmap-launch"
              data-view="${esc(a.view || 'dashboard')}"
              ${a.sub ? `data-sub="${esc(a.sub)}"` : ''}
              ${a.part ? `data-part="${esc(a.part)}"` : ''}
              ${a.rate ? `data-rate="${esc(a.rate)}"` : ''}
              ${a.vocabTab ? `data-vocab-tab="${esc(a.vocabTab)}"` : ''}
              ${a.theme ? `data-theme="${esc(a.theme)}"` : ''}
            >${esc(a.label)}</button>
          `).join('')}
        </div>
        <div class="row-wrap">
          <button type="button" class="btn ${curDone ? 'btn-ok' : 'btn-primary'} btn-sm" data-action="roadmap-toggle" data-id="${cur.id}">
            ${curDone ? `✓ Đã xong Ngày ${cur.dayNumber}` : `Đánh dấu hoàn thành Ngày ${cur.dayNumber}`}
          </button>
          <button type="button" class="btn btn-sm" data-action="roadmap-ask-ai" data-id="${cur.id}">
            Hỏi Gia sư AI về bài này
          </button>
        </div>
      </section>

      <div class="stack-sm">
        <div class="seg-scroll" role="group" aria-label="Chọn giai đoạn lộ trình">
          ${ROADMAP_PHASES.map((ph) => {
            const pp = summary.phaseProgress[ph.id] || { done: 0, total: 15 };
            return `
              <button
                type="button"
                class="chip ${activePhaseId === ph.id ? 'is-active' : ''}"
                data-action="roadmap-phase"
                data-phase="${ph.id}"
              >${esc(ph.shortLabel)} (${pp.done}/${pp.total})</button>
            `;
          }).join('')}
        </div>
        <div class="surface-note text-sm">
          <strong>${esc(activePhase.title)}:</strong> ${esc(activePhase.goal)}
        </div>
      </div>

      <div class="stack">
        ${activePhase.weekRange.map((weekNum) => {
          const days = ROADMAP_DAYS.filter((d) => d.week === weekNum);
          const doneCount = days.filter((d) => Boolean(doneMap[d.id])).length;
          const detailsKey = `rm_w_${weekNum}`;
          const shouldOpen = ui.openDetails?.[detailsKey] !== undefined
            ? Boolean(ui.openDetails[detailsKey])
            : (weekNum === summary.currentWeek);

          return `
            <details class="details-box" data-details-key="${detailsKey}" ${shouldOpen ? 'open' : ''}>
              <summary>
                <span class="row-wrap" style="gap:8px;">
                  <span>Tuần ${weekNum}</span>
                  <span class="tag ${doneCount === days.length ? 'tag-ok' : 'tag-navy'} tabular">${doneCount}/${days.length} buổi</span>
                </span>
              </summary>
              <div class="details-body stack-sm">
                ${days.map((d) => {
                  const isDone = Boolean(doneMap[d.id]);
                  const isCur = d.id === cur.id && !summary.allCompleted;
                  return `
                    <div class="roadmap-day ${isDone ? 'is-done' : ''} ${isCur ? 'is-current' : ''}">
                      <div class="row-between" style="align-items:flex-start;gap:10px;">
                        <button
                          type="button"
                          class="roadmap-check-btn ${isDone ? 'is-done' : ''}"
                          data-action="roadmap-toggle"
                          data-id="${d.id}"
                          aria-label="${isDone ? `Bỏ đánh dấu hoàn thành Ngày ${d.dayNumber}` : `Đánh dấu hoàn thành Ngày ${d.dayNumber}`}"
                          aria-pressed="${isDone ? 'true' : 'false'}"
                        >${isDone ? '✓' : d.dayNumber}</button>
                        <div style="flex:1;min-width:0;" class="stack-sm">
                          <div class="row-between" style="flex-wrap:wrap;gap:6px;">
                            <div class="fw-700 text-sm">${esc(d.title)}</div>
                            <span class="text-xs text-muted tabular">~${d.minutes} phút</span>
                          </div>
                          <ul class="roadmap-task-list">
                            ${d.tasks.map((t) => `<li>${esc(t)}</li>`).join('')}
                          </ul>
                          <div class="row-wrap">
                            ${(d.actions || []).map((a) => `
                              <button
                                type="button"
                                class="btn btn-sm"
                                data-action="roadmap-launch"
                                data-view="${esc(a.view || 'dashboard')}"
                                ${a.sub ? `data-sub="${esc(a.sub)}"` : ''}
                                ${a.part ? `data-part="${esc(a.part)}"` : ''}
                                ${a.rate ? `data-rate="${esc(a.rate)}"` : ''}
                                ${a.vocabTab ? `data-vocab-tab="${esc(a.vocabTab)}"` : ''}
                                ${a.theme ? `data-theme="${esc(a.theme)}"` : ''}
                              >${esc(a.label)}</button>
                            `).join('')}
                          </div>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </details>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
