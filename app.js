const DB_KEY = "qldc_v32_state_v1";
const THEME_KEY = "qldc_v32_theme_v1";

const DEFAULT_STATE = {
  config: {
    apiEndpoint: "/api",
    gasUrl: "",
    qrBankBin: "",
    qrAccountNo: "",
    qrAccountName: "",
    pinLockEnabled: true
  },
  session: {
    role: "ADMIN_ROOT",
    username: "admin",
    fullName: "Quản trị viên hệ thống",
    assignedArea: ""
  },
  accounts: [
    {
      id: "acc-admin",
      username: "admin",
      password: "0000",
      pin: "1234",
      role: "ADMIN_ROOT",
      fullName: "Trưởng thôn / Quản trị viên",
      assignedArea: "",
      email: "quantri@example.vn"
    },
    {
      id: "acc-cb1",
      username: "to1",
      password: "0123",
      pin: "",
      role: "OFFICER",
      fullName: "Tổ trưởng Thôn 1",
      assignedArea: "Thôn 1",
      email: "to1@example.vn"
    }
  ],
  customColumns: [
    { id: "col_bhyt", label: "Số thẻ BHYT", defaultValue: "" },
    { id: "col_bien_so", label: "Biển số xe", defaultValue: "" }
  ],
  areas: [
    { name: "Thôn 1", officer: "Nguyễn Văn Minh" },
    { name: "Thôn 2", officer: "Lê Hoàng Nam" }
  ],
  households: [
    {
      id: "hh-001",
      householdCode: "HK-001",
      headName: "Nguyễn Văn Minh",
      area: "Thôn 1",
      address: "Xóm Ao Sen, Thôn 1",
      phone: "0912345678",
      category: "Thường trú",
      note: "Hộ gốc lâu năm",
      extraCols: {}
    },
    {
      id: "hh-002",
      householdCode: "HK-002",
      headName: "Lê Hoàng Nam",
      area: "Thôn 2",
      address: "Ngõ 4, Thôn 2",
      phone: "0987654321",
      category: "Tạm trú",
      note: "Đăng ký tạm trú có thời hạn",
      extraCols: {}
    }
  ],
  residents: [
    {
      id: "nk-001",
      residentCode: "NK-001",
      householdCode: "HK-001",
      fullName: "Nguyễn Văn Minh",
      relation: "Chủ hộ",
      dob: "1978-05-14",
      gender: "Nam",
      idCard: "025078001122",
      phone: "0912345678",
      residencyStatus: "Thường trú",
      occupation: "Nông nghiệp / Kinh doanh",
      organization: "Hội Nông dân",
      docImage: "",
      docLabel: "CCCD Chủ hộ HK-001",
      extraCols: { col_bhyt: "DN42525001122", col_bien_so: "19K1-12345" }
    },
    {
      id: "nk-002",
      residentCode: "NK-002",
      householdCode: "HK-001",
      fullName: "Trần Thị Lan",
      relation: "Vợ",
      dob: "1982-09-20",
      gender: "Nữ",
      idCard: "025182003344",
      phone: "0912345679",
      residencyStatus: "Thường trú",
      occupation: "Giáo viên",
      organization: "Hội Phụ nữ",
      docImage: "",
      docLabel: "CCCD Thành viên HK-001",
      extraCols: { col_bhyt: "DN42525003344", col_bien_so: "" }
    },
    {
      id: "nk-003",
      residentCode: "NK-003",
      householdCode: "HK-001",
      fullName: "Nguyễn Bé Nhỏ",
      relation: "Con",
      dob: "2022-07-10",
      gender: "Nam",
      idCard: "",
      phone: "",
      residencyStatus: "Thường trú",
      occupation: "Trẻ nhỏ",
      organization: "",
      docImage: "",
      docLabel: "",
      extraCols: { col_bhyt: "TE42525009999", col_bien_so: "" }
    },
    {
      id: "nk-004",
      residentCode: "NK-004",
      householdCode: "HK-002",
      fullName: "Lê Hoàng Nam",
      relation: "Chủ hộ",
      dob: "1999-11-03",
      gender: "Nam",
      idCard: "001199005566",
      phone: "0987654321",
      residencyStatus: "Tạm trú",
      occupation: "Kỹ thuật viên",
      organization: "Đoàn Thanh niên",
      docImage: "",
      docLabel: "Giấy xác nhận tạm trú HK-002",
      extraCols: { col_bhyt: "", col_bien_so: "29H1-67890" }
    }
  ],
  movements: [
    {
      id: "mv-001",
      period: "12/2026",
      date: "2026-12-05",
      householdCode: "HK-002",
      fullName: "Lê Hoàng Nam",
      type: "Đăng ký tạm trú",
      reason: "Làm việc và lưu trú tại địa phương",
      attachment: ""
    }
  ],
  funds: [
    {
      id: "fd-001",
      period: "2026",
      householdCode: "HK-001",
      headName: "Nguyễn Văn Minh",
      fundName: "Quỹ Khuyến học",
      amount: 200000,
      status: "Đã nộp",
      paidDate: "2026-11-20",
      proofImage: ""
    }
  ],
  charter: {
    title: "HƯƠNG ƯỚC & QUY ƯỚC KHU DÂN CƯ",
    content: "1. Chấp hành tốt chủ trương, chính sách của Đảng, pháp luật của Nhà nước và quy định địa phương.\n2. Giữ gìn an ninh trật tự, vệ sinh môi trường, nếp sống văn minh trong việc cưới, việc tang và lễ hội.\n3. Đoàn kết, tương trợ lẫn nhau, tích cực tham gia các phong trào và đóng góp quỹ cộng đồng đầy đủ, đúng hạn."
  },
  notices: [
    {
      id: "nt-001",
      title: "Thông báo họp khu dân cư & rà soát danh sách cử tri",
      date: "2026-12-15",
      detail: "Kính mời đại diện các hộ gia đình tham dự họp tại Nhà văn hóa lúc 19h30 ngày 15/12/2026."
    }
  ],
  snapshots: []
};

let state = loadState();
let activeTab = 0;

function loadState() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      localStorage.setItem(DB_KEY, JSON.stringify(DEFAULT_STATE));
      return structuredClone(DEFAULT_STATE);
    }
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(DB_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const box = document.getElementById("toastBox");
  box.textContent = msg;
  box.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => box.classList.add("hidden"), 2800);
}

function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function calcAge(dobStr) {
  if (!dobStr) return null;
  const birth = new Date(dobStr);
  if (Number.isNaN(birth.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
  return age;
}

function getAgeTags(dobStr) {
  const age = calcAge(dobStr);
  if (age === null) return [];
  const tags = [];
  if (age < 6) tags.push({ text: `Trẻ em (${age}t)`, cls: "child" });
  if (age >= 18) tags.push({ text: `Cử tri (${age}t)`, cls: "voter" });
  if (age >= 60) tags.push({ text: `Cao tuổi (${age}t)`, cls: "elder" });
  if (!tags.length) tags.push({ text: `${age} tuổi`, cls: "" });
  return tags;
}

function canEditArea(areaName) {
  if (state.session.role === "ADMIN_ROOT") return true;
  if (state.session.role === "OFFICER") {
    return !state.session.assignedArea || state.session.assignedArea === areaName;
  }
  return false;
}

function verifyPinIfNeeded(actionLabel = "thao tác chỉnh sửa") {
  if (state.session.role !== "ADMIN_ROOT" || !state.config.pinLockEnabled) return true;
  const rootAcc = state.accounts.find(a => a.role === "ADMIN_ROOT");
  const expectedPin = rootAcc?.pin || "1234";
  const entered = prompt(`Nhập mã PIN Quản trị viên để xác nhận ${actionLabel}:`);
  if (entered === null) return false;
  if (entered.trim() !== expectedPin) {
    showToast("Mã PIN không chính xác!");
    return false;
  }
  return true;
}

function readFileAsDataUrl(file, cb) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => cb(reader.result);
  reader.readAsDataURL(file);
}

function openLightbox(src, caption = "") {
  if (!src) return;
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxCaption").textContent = caption;
  document.getElementById("lightboxOverlay").classList.remove("hidden");
}

function setTab(index) {
  activeTab = Math.max(0, Math.min(4, index));
  document.querySelectorAll(".tab-panel").forEach((p, i) => {
    p.classList.toggle("active", i === activeTab);
  });
  document.querySelectorAll(".dock-item").forEach((b, i) => {
    b.classList.toggle("active", i === activeTab);
  });
  renderAll();
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", saved);
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  showToast(`Đã chuyển giao diện chế độ ${next === "dark" ? "Tối" : "Sáng"}`);
}

function updateBanner() {
  const roleLabel =
    state.session.role === "ADMIN_ROOT"
      ? "Quản trị viên (ADMIN_ROOT)"
      : state.session.role === "OFFICER"
      ? "Cán bộ phụ trách"
      : "Tra cứu (Chỉ xem)";
  const areaText = state.session.assignedArea ? state.session.assignedArea : "Toàn địa bàn";
  document.getElementById("activeUserBanner").textContent =
    `${state.session.fullName} (${roleLabel}) • Địa bàn: ${areaText}`;
}

function renderKpis(filteredHouseholds, filteredResidents) {
  const totalHh = filteredHouseholds.length;
  const totalNk = filteredResidents.length;
  const male = filteredResidents.filter(r => r.gender === "Nam").length;
  const female = filteredResidents.filter(r => r.gender === "Nữ").length;

  let voters = 0;
  let children = 0;
  let elders = 0;
  let perm = 0;
  let temp = 0;

  filteredResidents.forEach(r => {
    const age = calcAge(r.dob);
    if (age !== null) {
      if (age >= 18) voters++;
      if (age < 6) children++;
      if (age >= 60) elders++;
    }
    if (r.residencyStatus === "Thường trú") perm++;
    if (r.residencyStatus === "Tạm trú") temp++;
  });

  document.getElementById("kpiHouseholds").textContent = totalHh;
  document.getElementById("kpiResidents").textContent = totalNk;
  document.getElementById("kpiGenderMeta").textContent = `Nam: ${male} • Nữ: ${female}`;
  document.getElementById("kpiVoters").textContent = voters;
  document.getElementById("kpiAgeGroupMeta").textContent = `Trẻ <6t: ${children} • Cao tuổi ≥60t: ${elders}`;
  document.getElementById("kpiResidencySplit").textContent = `${perm} / ${temp}`;
}

function renderTab1() {
  const areaSel = document.getElementById("hhAreaFilter");
  const prevArea = areaSel.value;
  const areaNames = [...new Set([...state.areas.map(a => a.name), ...state.households.map(h => h.area).filter(Boolean)])];
  areaSel.innerHTML = `<option value="">Tất cả Xóm / Tổ / Ngõ</option>` +
    areaNames.map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join("");
  if (areaNames.includes(prevArea)) areaSel.value = prevArea;

  const q = document.getElementById("hhSearchInput").value.trim().toLowerCase();
  const fArea = areaSel.value;
  const fCat = document.getElementById("hhCategoryFilter").value;

  const visibleResidents = state.residents.filter(r => {
    const hh = state.households.find(h => h.householdCode === r.householdCode);
    const area = hh?.area || "";
    const cat = hh?.category || "";
    const matchArea = !fArea || area === fArea;
    const matchCat = !fCat || cat === fCat || r.residencyStatus === fCat;
    const hay = [r.householdCode, r.fullName, r.idCard, r.phone, r.occupation, r.organization, hh?.headName, hh?.address].join(" ").toLowerCase();
    return matchArea && matchCat && (!q || hay.includes(q));
  });

  const visibleHouseholds = state.households.filter(h => {
    const matchArea = !fArea || h.area === fArea;
    const matchCat = !fCat || h.category === fCat;
    const hasMatchingMember = visibleResidents.some(r => r.householdCode === h.householdCode);
    const hay = [h.householdCode, h.headName, h.address, h.area, h.phone, h.note].join(" ").toLowerCase();
    return matchArea && matchCat && (!q || hay.includes(q) || hasMatchingMember);
  });

  renderKpis(visibleHouseholds, visibleResidents);

  const container = document.getElementById("householdListContainer");
  if (!visibleHouseholds.length) {
    container.innerHTML = `<div class="glass household-card"><p class="muted">Không có hộ gia đình nào khớp với bộ lọc.</p></div>`;
    return;
  }

  container.innerHTML = visibleHouseholds.map(hh => {
    const members = state.residents.filter(r => r.householdCode === hh.householdCode);
    const editable = canEditArea(hh.area);
    const phoneClean = (hh.phone || "").replace(/\D/g, "");

    const membersHtml = members.map(m => {
      const tags = getAgeTags(m.dob);
      const mPhoneClean = (m.phone || "").replace(/\D/g, "");
      const extraBadges = state.customColumns
        .map(c => m.extraCols?.[c.id] ? `<span class="pill">${esc(c.label)}: ${esc(m.extraCols[c.id])}</span>` : "")
        .join("");

      return `
        <div class="member-card">
          <div class="member-top">
            <div>
              <strong>${esc(m.fullName)}</strong>
              <div class="muted">${esc(m.relation || "Thành viên")} • ${esc(m.gender)} • ${esc(m.residencyStatus)}</div>
            </div>
            ${m.docImage ? `<img src="${esc(m.docImage)}" class="thumb-preview" onclick="openLightbox('${esc(m.docImage)}', '${esc(m.docLabel || m.fullName)}')" title="Phóng to ảnh giấy tờ" />` : ""}
          </div>
          <div class="member-tags">
            ${tags.map(t => `<span class="pill ${t.cls}">${esc(t.text)}</span>`).join("")}
            ${m.idCard ? `<span class="pill">CCCD: ${esc(m.idCard)}</span>` : ""}
            ${m.occupation ? `<span class="pill">${esc(m.occupation)}</span>` : ""}
            ${m.organization ? `<span class="pill">${esc(m.organization)}</span>` : ""}
            ${extraBadges}
          </div>
          <div class="member-actions">
            ${mPhoneClean ? `
              <a class="link-chip" href="tel:${esc(mPhoneClean)}">📞 ${esc(m.phone)}</a>
              <a class="link-chip" href="https://zalo.me/${esc(mPhoneClean)}" target="_blank" rel="noopener">💬 Zalo</a>
            ` : `<span class="muted">Chưa có SĐT</span>`}
            <button type="button" class="link-chip" onclick="showHouseholdSlip('${esc(hh.id)}', '${esc(m.id)}')">📄 Phiếu xác nhận</button>
            ${editable ? `
              <button type="button" class="link-chip" onclick="openResidentModal('${esc(hh.householdCode)}', '${esc(m.id)}')">✏️ Sửa</button>
              <button type="button" class="link-chip" onclick="deleteResident('${esc(m.id)}')">🗑️ Xóa</button>
            ` : ""}
          </div>
        </div>
      `;
    }).join("");

    return `
      <article class="glass household-card">
        <div class="hh-header">
          <div>
            <div class="hh-title-line">
              <span class="pill">${esc(hh.householdCode)}</span>
              <strong>Chủ hộ: ${esc(hh.headName)}</strong>
              <span class="pill">${esc(hh.category || "Thường trú")}</span>
              <span class="pill">${members.length} nhân khẩu</span>
            </div>
            <p class="muted" style="margin-top:6px">
              📍 ${esc(hh.area || "")} ${hh.address ? "• " + esc(hh.address) : ""}
              ${hh.phone ? ` • 📞 <a href="tel:${esc(phoneClean)}" style="color:var(--accent)">${esc(hh.phone)}</a> <a href="https://zalo.me/${esc(phoneClean)}" target="_blank" rel="noopener" style="color:var(--accent-2)">[Zalo]</a>` : ""}
            </p>
            ${hh.note ? `<p class="muted" style="margin-top:3px">Ghi chú: ${esc(hh.note)}</p>` : ""}
          </div>
          <div class="btn-row">
            <button type="button" class="glass-btn" onclick="showHouseholdSlip('${esc(hh.id)}')">📄 Phiếu hộ dân</button>
            ${editable ? `
              <button type="button" class="glass-btn accent-btn" onclick="openResidentModal('${esc(hh.householdCode)}')">+ Nhân khẩu</button>
              <button type="button" class="glass-btn" onclick="openHouseholdModal('${esc(hh.id)}')">Sửa hộ</button>
              <button type="button" class="glass-btn danger-btn" onclick="deleteHousehold('${esc(hh.id)}')">Xóa</button>
            ` : ""}
          </div>
        </div>
        <div class="members-grid">${membersHtml || `<p class="muted">Chưa có nhân khẩu nào trong hộ này.</p>`}</div>
      </article>
    `;
  }).join("");
}

window.showHouseholdSlip = function(hhId, residentId = null) {
  const hh = state.households.find(h => h.id === hhId);
  if (!hh) return;
  const members = state.residents.filter(r => r.householdCode === hh.householdCode);
  const focusMember = residentId ? members.find(m => m.id === residentId) : null;

  const textSummary = [
    `PHIẾU XÁC NHẬN THÔNG TIN HỘ DÂN (${hh.householdCode})`,
    `Chủ hộ: ${hh.headName} | Phân loại: ${hh.category}`,
    `Địa chỉ: ${hh.area} - ${hh.address} | SĐT: ${hh.phone || "N/A"}`,
    `Danh sách nhân khẩu (${members.length}):`,
    ...members.map((m, idx) =>
      `${idx + 1}. ${m.fullName} (${m.relation || "Thành viên"}) - NS: ${m.dob || "N/A"} - CCCD: ${m.idCard || "N/A"} - SĐT: ${m.phone || "N/A"} - ${m.residencyStatus}`
    )
  ].join("
");

  openModal({
    title: focusMember ? `Phiếu xác nhận — ${focusMember.fullName}` : `Phiếu xác nhận hộ — ${hh.householdCode}`,
    bodyHtml: `
      <div id="slipCaptureBox" style="padding:14px;border-radius:14px;background:var(--glass-bg-strong);border:1px solid var(--glass-border)">
        <h4 style="margin-bottom:6px">PHIẾU XÁC NHẬN THÔNG TIN HỘ DÂN</h4>
        <p class="muted">Mã hộ: <strong>${esc(hh.householdCode)}</strong> • Chủ hộ: <strong>${esc(hh.headName)}</strong> • Loại hộ: ${esc(hh.category)}</p>
        <p class="muted" style="margin-bottom:10px">Địa chỉ: ${esc(hh.area)} ${esc(hh.address)} • SĐT: ${esc(hh.phone || "-")}</p>
        <table class="data-table">
          <thead>
            <tr><th>Họ tên</th><th>Quan hệ</th><th>Ngày sinh</th><th>CCCD</th><th>SĐT</th><th>Cư trú</th></tr>
          </thead>
          <tbody>
            ${members.map(m => `
              <tr>
                <td><strong>${esc(m.fullName)}</strong></td>
                <td>${esc(m.relation)}</td>
                <td>${esc(m.dob)}</td>
                <td>${esc(m.idCard)}</td>
                <td>${esc(m.phone)}</td>
                <td>${esc(m.residencyStatus)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <textarea class="glass-input full-w" rows="5" readonly>${esc(textSummary)}</textarea>
    `,
    footHtml: `
      <button type="button" class="glass-btn" id="btnCopySlipText">📋 Sao chép gửi Zalo</button>
      <button type="button" class="glass-btn accent-btn" id="btnExportSlipPng">🖼️ Xuất ảnh PNG</button>
    `
  });

  document.getElementById("btnCopySlipText").onclick = () => {
    navigator.clipboard?.writeText(textSummary);
    showToast("Đã sao chép phiếu xác nhận để gửi Zalo");
  };

  document.getElementById("btnExportSlipPng").onclick = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 140 + members.length * 36;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(`PHIẾU XÁC NHẬN THÔNG TIN HỘ DÂN — ${hh.householdCode}`, 30, 42);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "16px sans-serif";
    ctx.fillText(`Chủ hộ: ${hh.headName} | Địa chỉ: ${hh.area} - ${hh.address} | SĐT: ${hh.phone || "-"}`, 30, 74);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "14px sans-serif";
    members.forEach((m, i) => {
      ctx.fillText(
        `${i + 1}. ${m.fullName} | ${m.relation || "-"} | NS: ${m.dob || "-"} | CCCD: ${m.idCard || "-"} | SĐT: ${m.phone || "-"} | ${m.residencyStatus}`,
        30,
        112 + i * 32
      );
    });
    const link = document.createElement("a");
    link.download = `phieu-ho-dan-${hh.householdCode}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Đã xuất phiếu xác nhận dạng ảnh PNG");
  };
};

function renderTab2() {
  const q = document.getElementById("sumSearchInput").value.trim().toLowerCase();
  const tagFilter = document.getElementById("sumTagFilter").value;

  const baseHeaders = [
    "Mã NK", "Mã hộ", "Họ và tên", "Quan hệ", "Ngày sinh", "Nhóm tuổi",
    "Giới tính", "Số CCCD", "Số điện thoại", "Cư trú", "Nghề nghiệp", "Đoàn thể"
  ];

  const thead = document.getElementById("summaryThead");
  thead.innerHTML = `
    <tr>
      ${baseHeaders.map(h => `<th>${esc(h)}</th>`).join("")}
      ${state.customColumns.map(c => `
        <th>
          ${esc(c.label)}
          <button type="button" class="link-chip" style="padding:1px 5px;margin-left:4px" onclick="renameCustomCol('${esc(c.id)}')" title="Đổi tên cột">✏️</button>
          <button type="button" class="link-chip" style="padding:1px 5px" onclick="removeCustomCol('${esc(c.id)}')" title="Xóa cột">×</button>
        </th>
      `).join("")}
      <th>
        <button type="button" class="glass-btn accent-btn" style="padding:4px 9px;font-size:0.78rem" onclick="promptAddCustomColumn()">+ Cột</button>
      </th>
    </tr>
  `;

  const rows = state.residents.filter(r => {
    const ageTags = getAgeTags(r.dob).map(t => t.text);
    const matchTag = !tagFilter || ageTags.some(t => t.includes(tagFilter.split(" ")[0]));
    const hay = [
      r.residentCode, r.householdCode, r.fullName, r.idCard, r.phone,
      r.occupation, r.organization, ...ageTags
    ].join(" ").toLowerCase();
    return matchTag && (!q || hay.includes(q));
  });

  const tbody = document.getElementById("summaryTbody");
  tbody.innerHTML = rows.map(r => {
    const tagsText = getAgeTags(r.dob).map(t => t.text).join(", ");
    const extraCells = state.customColumns.map(c => `
      <td>
        <input type="text" class="cell-edit" value="${esc(r.extraCols?.[c.id] || c.defaultValue || "")}"
          onchange="updateResidentExtraCell('${esc(r.id)}', '${esc(c.id)}', this.value)" />
      </td>
    `).join("");

    return `
      <tr>
        <td>${esc(r.residentCode)}</td>
        <td><strong>${esc(r.householdCode)}</strong></td>
        <td><input type="text" class="cell-edit" value="${esc(r.fullName)}" onchange="updateResidentField('${esc(r.id)}', 'fullName', this.value)" /></td>
        <td><input type="text" class="cell-edit" value="${esc(r.relation)}" onchange="updateResidentField('${esc(r.id)}', 'relation', this.value)" /></td>
        <td>${esc(r.dob)}</td>
        <td>${esc(tagsText)}</td>
        <td>${esc(r.gender)}</td>
        <td><input type="text" class="cell-edit" value="${esc(r.idCard)}" onchange="updateResidentField('${esc(r.id)}', 'idCard', this.value)" /></td>
        <td><input type="text" class="cell-edit" value="${esc(r.phone)}" onchange="updateResidentField('${esc(r.id)}', 'phone', this.value)" /></td>
        <td>${esc(r.residencyStatus)}</td>
        <td><input type="text" class="cell-edit" value="${esc(r.occupation)}" onchange="updateResidentField('${esc(r.id)}', 'occupation', this.value)" /></td>
        <td><input type="text" class="cell-edit" value="${esc(r.organization)}" onchange="updateResidentField('${esc(r.id)}', 'organization', this.value)" /></td>
        ${extraCells}
        <td></td>
      </tr>
    `;
  }).join("");

  const histEl = document.getElementById("snapshotHistoryList");
  if (!state.snapshots.length) {
    histEl.innerHTML = `<p class="muted">Chưa có kỳ thống kê nào được lưu chốt.</p>`;
  } else {
    histEl.innerHTML = state.snapshots.map(s => `
      <div class="list-row-card">
        <div>
          <strong>Kỳ chốt: ${esc(s.period)}</strong>
          <div class="muted">Thời điểm: ${esc(s.savedAt)} • Tổng nhân khẩu: ${s.totalResidents} • Hộ: ${s.totalHouseholds}</div>
        </div>
        <button type="button" class="glass-btn" onclick="exportSnapshotCsv('${esc(s.id)}')">⬇️ Tải CSV kỳ này</button>
      </div>
    `).join("");
  }
}

window.updateResidentField = function(id, field, val) {
  if (!verifyPinIfNeeded("cập nhật bảng tổng hợp")) return renderTab2();
  const r = state.residents.find(x => x.id === id);
  if (!r) return;
  r[field] = val.trim();
  saveState();
  showToast("Đã cập nhật ô dữ liệu");
};

window.updateResidentExtraCell = function(id, colId, val) {
  if (!verifyPinIfNeeded("cập nhật cột tùy chỉnh")) return renderTab2();
  const r = state.residents.find(x => x.id === id);
  if (!r) return;
  r.extraCols = { ...(r.extraCols || {}), [colId]: val.trim() };
  saveState();
  showToast("Đã lưu giá trị cột mở rộng");
};

window.promptAddCustomColumn = function() {
  if (state.session.role !== "ADMIN_ROOT") {
    showToast("Chỉ Quản trị viên mới được thêm cột mở rộng");
    return;
  }
  const label = prompt("Nhập tên cột mới (VD: Số thẻ BHYT, Biển số xe, Ngày hết hạn tạm trú, Tiền sử bệnh lý):");
  if (!label || !label.trim()) return;
  const id = "col_" + Date.now();
  state.customColumns.push({ id, label: label.trim(), defaultValue: "" });
  saveState();
  renderAll();
  showToast(`Đã thêm cột "${label.trim()}"`);
};

window.renameCustomCol = function(colId) {
  if (state.session.role !== "ADMIN_ROOT") return showToast("Chỉ Quản trị viên mới được đổi tên cột");
  const col = state.customColumns.find(c => c.id === colId);
  if (!col) return;
  const nextLabel = prompt("Tên cột mới:", col.label);
  if (!nextLabel || !nextLabel.trim()) return;
  col.label = nextLabel.trim();
  saveState();
  renderAll();
  showToast("Đã đổi tên cột");
};

window.removeCustomCol = function(colId) {
  if (state.session.role !== "ADMIN_ROOT") return showToast("Chỉ Quản trị viên mới được xóa cột");
  if (!verifyPinIfNeeded("xóa cột mở rộng")) return;
  state.customColumns = state.customColumns.filter(c => c.id !== colId);
  saveState();
  renderAll();
  showToast("Đã xóa cột mở rộng");
};

function buildCsvContent(residentList) {
  const headers = [
    "Ma_NK", "Ma_Ho", "Ho_Ten", "Quan_He", "Ngay_Sinh", "Gioi_Tinh",
    "So_CCCD", "So_Dien_Thoai", "Tinh_Trang_Cu_Tru", "Nghe_Nghiep", "Doan_The",
    ...state.customColumns.map(c => c.label)
  ];
  const lines = [
    headers.join(","),
    ...residentList.map(r => {
      const base = [
        r.residentCode, r.householdCode, r.fullName, r.relation, r.dob, r.gender,
        r.idCard, r.phone, r.residencyStatus, r.occupation, r.organization
      ];
      const extra = state.customColumns.map(c => r.extraCols?.[c.id] || "");
      return [...base, ...extra].map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",");
    })
  ];
  return "﻿" + lines.join("
");
}

function downloadCsv(filename, content) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

window.exportSnapshotCsv = function(snapId) {
  const snap = state.snapshots.find(s => s.id === snapId);
  if (!snap) return;
  downloadCsv(`chot-ky-${snap.period.replace(/[\/:*?"<>|]/g, "-")}.csv`, buildCsvContent(snap.rows || []));
};

function renderTab3() {
  const mFilter = document.getElementById("movMonthFilter").value.trim();
  const tFilter = document.getElementById("movTypeFilter").value;

  const movs = state.movements.filter(m =>
    (!mFilter || (m.period || "").includes(mFilter)) &&
    (!tFilter || m.type === tFilter)
  );

  document.getElementById("movementListContainer").innerHTML = movs.length
    ? movs.map(m => `
      <div class="list-row-card">
        <div>
          <strong>${esc(m.type)}</strong> • <span class="pill">${esc(m.period)}</span>
          <div class="muted">Hộ: <strong>${esc(m.householdCode)}</strong> • Họ tên: <strong>${esc(m.fullName)}</strong> • Ngày: ${esc(m.date)}</div>
          ${m.reason ? `<div class="muted">Lý do: ${esc(m.reason)}</div>` : ""}
        </div>
        ${m.attachment ? `<img src="${esc(m.attachment)}" class="thumb-preview" onclick="openLightbox('${esc(m.attachment)}', '${esc(m.fullName)}')" />` : ""}
      </div>
    `).join("")
    : `<p class="muted">Chưa có bản ghi biến động nhân khẩu nào.</p>`;

  const totalAmount = state.funds.reduce((sum, f) => sum + Number(f.amount || 0), 0);
  const paidAmount = state.funds.filter(f => f.status === "Đã nộp").reduce((sum, f) => sum + Number(f.amount || 0), 0);

  document.getElementById("fundSummaryBar").innerHTML = `
    <span class="pill">Tổng khoản thu: ${totalAmount.toLocaleString("vi-VN")} đ</span>
    <span class="pill voter">Đã nộp: ${paidAmount.toLocaleString("vi-VN")} đ</span>
  `;

  document.getElementById("fundListContainer").innerHTML = state.funds.length
    ? state.funds.map(f => {
      const qrPayload = state.config.qrBankBin && state.config.qrAccountNo
        ? `https://img.vietqr.io/image/${encodeURIComponent(state.config.qrBankBin)}-${encodeURIComponent(state.config.qrAccountNo)}-compact2.png?amount=${Number(f.amount || 0)}&addInfo=${encodeURIComponent(f.householdCode + " " + f.fundName)}&accountName=${encodeURIComponent(state.config.qrAccountName || "")}`
        : "";
      return `
        <div class="list-row-card">
          <div>
            <strong>${esc(f.fundName)}</strong> • <span class="pill">${esc(f.period)}</span>
            <div class="muted">Hộ: <strong>${esc(f.householdCode)}</strong> (${esc(f.headName)}) • Số tiền: <strong>${Number(f.amount || 0).toLocaleString("vi-VN")} đ</strong></div>
            <div class="muted">Trạng thái: ${esc(f.status)} ${f.paidDate ? "• Ngày nộp: " + esc(f.paidDate) : ""}</div>
          </div>
          <div class="btn-row">
            ${qrPayload ? `<button type="button" class="glass-btn" onclick="openLightbox('${esc(qrPayload)}', 'Mã VietQR — ${esc(f.householdCode)}')">QR Thu</button>` : ""}
            ${f.proofImage ? `<img src="${esc(f.proofImage)}" class="thumb-preview" onclick="openLightbox('${esc(f.proofImage)}', 'Ảnh CK ${esc(f.householdCode)}')" />` : ""}
          </div>
        </div>
      `;
    }).join("")
    : `<p class="muted">Chưa có dữ liệu đóng góp quỹ.</p>`;
}

function renderTab4() {
  document.getElementById("charterTitleInput").value = state.charter.title || "";
  document.getElementById("charterBodyInput").value = (state.charter.content || "").replace(/\n/g, "
");

  document.getElementById("noticeListContainer").innerHTML = state.notices.length
    ? state.notices.map(n => {
      const zText = `📢 ${n.title}
📅 Thời gian: ${n.date}
${n.detail}`;
      return `
        <div class="list-row-card">
          <div>
            <strong>${esc(n.title)}</strong> <span class="pill">${esc(n.date)}</span>
            <div class="muted" style="margin-top:4px">${esc(n.detail)}</div>
          </div>
          <button type="button" class="glass-btn" onclick="copyNoticeText(${JSON.stringify(zText)})">📋 Gửi Zalo</button>
        </div>
      `;
    }).join("")
    : `<p class="muted">Chưa có thông báo cộng đồng nào.</p>`;
}

window.copyNoticeText = function(txt) {
  navigator.clipboard?.writeText(txt);
  showToast("Đã sao chép nội dung thông báo gửi nhóm Zalo");
};

function renderTab5() {
  document.getElementById("customColsList").innerHTML = state.customColumns.length
    ? state.customColumns.map(c => `
      <div class="list-row-card">
        <span><strong>${esc(c.label)}</strong> <span class="muted">(${esc(c.id)})</span></span>
        <div class="btn-row">
          <button type="button" class="glass-btn" onclick="renameCustomCol('${esc(c.id)}')">Sửa</button>
          <button type="button" class="glass-btn danger-btn" onclick="removeCustomCol('${esc(c.id)}')">Xóa</button>
        </div>
      </div>
    `).join("")
    : `<p class="muted">Chưa có cột mở rộng nào.</p>`;

  document.getElementById("areasListContainer").innerHTML = state.areas.map((a, idx) => `
    <div class="list-row-card">
      <div><strong>${esc(a.name)}</strong> <span class="muted">• Phụ trách: ${esc(a.officer || "Chưa gán")}</span></div>
      <button type="button" class="glass-btn danger-btn" onclick="removeArea(${idx})">Xóa</button>
    </div>
  `).join("");

  document.getElementById("accountsListContainer").innerHTML = state.accounts.map(acc => `
    <div class="list-row-card">
      <div>
        <strong>${esc(acc.fullName)}</strong> <span class="pill">${esc(acc.role)}</span>
        <div class="muted">Tài khoản: ${esc(acc.username)} • Địa bàn: ${esc(acc.assignedArea || "Tất cả")}</div>
      </div>
    </div>
  `).join("");
}

window.removeArea = function(idx) {
  if (state.session.role !== "ADMIN_ROOT") return showToast("Chỉ Quản trị viên mới được xóa địa bàn");
  state.areas.splice(idx, 1);
  saveState();
  renderTab5();
  renderTab1();
};

function openModal({ title, bodyHtml, footHtml }) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = bodyHtml;
  document.getElementById("modalFoot").innerHTML = footHtml || `<button type="button" class="glass-btn" onclick="closeModal()">Đóng</button>`;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}

window.closeModal = function() {
  document.getElementById("modalBackdrop").classList.add("hidden");
};

window.openHouseholdModal = function(hhId = null) {
  const existing = hhId ? state.households.find(h => h.id === hhId) : null;
  const areaOpts = state.areas.map(a => `<option value="${esc(a.name)}" ${existing?.area === a.name ? "selected" : ""}>${esc(a.name)}</option>`).join("");

  openModal({
    title: existing ? "Sửa Hộ Gia Đình" : "Thêm Hộ Gia Đình",
    bodyHtml: `
      <div class="field-grid">
        <div class="field-box">
          <label>Mã hộ / Số hộ *</label>
          <input type="text" id="mHhCode" class="glass-input" value="${esc(existing?.householdCode || "")}" placeholder="VD: HK-003" />
        </div>
        <div class="field-box">
          <label>Chủ hộ *</label>
          <input type="text" id="mHhHead" class="glass-input" value="${esc(existing?.headName || "")}" placeholder="Họ tên chủ hộ" />
        </div>
        <div class="field-box">
          <label>Xóm / Tổ / Ngõ</label>
          <select id="mHhArea" class="glass-input">${areaOpts}<option value="">Khác</option></select>
        </div>
        <div class="field-box">
          <label>Phân loại hộ</label>
          <select id="mHhCat" class="glass-input">
            ${["Thường trú", "Tạm trú", "Hộ chính sách", "Hộ cận nghèo"].map(c =>
              `<option value="${c}" ${existing?.category === c ? "selected" : ""}>${c}</option>`
            ).join("")}
          </select>
        </div>
        <div class="field-box">
          <label>SĐT liên hệ</label>
          <input type="text" id="mHhPhone" class="glass-input" value="${esc(existing?.phone || "")}" placeholder="09..." />
        </div>
        <div class="field-box">
          <label>Địa chỉ chi tiết</label>
          <input type="text" id="mHhAddr" class="glass-input" value="${esc(existing?.address || "")}" placeholder="Số nhà, ngõ, xóm..." />
        </div>
        <div class="field-box span-2">
          <label>Ghi chú</label>
          <input type="text" id="mHhNote" class="glass-input" value="${esc(existing?.note || "")}" />
        </div>
      </div>
    `,
    footHtml: `
      <button type="button" class="glass-btn" onclick="closeModal()">Hủy</button>
      <button type="button" class="glass-btn accent-btn" id="btnSaveHhModal">Lưu hộ dân</button>
    `
  });

  document.getElementById("btnSaveHhModal").onclick = () => {
    const code = document.getElementById("mHhCode").value.trim();
    const head = document.getElementById("mHhHead").value.trim();
    if (!code || !head) return showToast("Vui lòng nhập Mã hộ và Chủ hộ");

    const payload = {
      id: existing?.id || "hh-" + Date.now(),
      householdCode: code,
      headName: head,
      area: document.getElementById("mHhArea").value,
      category: document.getElementById("mHhCat").value,
      phone: document.getElementById("mHhPhone").value.trim(),
      address: document.getElementById("mHhAddr").value.trim(),
      note: document.getElementById("mHhNote").value.trim(),
      extraCols: existing?.extraCols || {}
    };

    if (existing) {
      state.households = state.households.map(h => h.id === existing.id ? payload : h);
    } else {
      state.households.unshift(payload);
    }
    saveState();
    closeModal();
    renderAll();
    showToast("Đã lưu thông tin hộ gia đình");
  };
};

window.deleteHousehold = function(hhId) {
  if (!verifyPinIfNeeded("xóa hộ gia đình")) return;
  const hh = state.households.find(h => h.id === hhId);
  if (!hh) return;
  state.households = state.households.filter(h => h.id !== hhId);
  state.residents = state.residents.filter(r => r.householdCode !== hh.householdCode);
  saveState();
  renderAll();
  showToast("Đã xóa hộ gia đình");
};

window.openResidentModal = function(householdCode = "", residentId = null) {
  const existing = residentId ? state.residents.find(r => r.id === residentId) : null;
  let uploadedImg = existing?.docImage || "";

  const extraInputs = state.customColumns.map(c => `
    <div class="field-box">
      <label>${esc(c.label)}</label>
      <input type="text" class="glass-input m-extra-col" data-col="${esc(c.id)}" value="${esc(existing?.extraCols?.[c.id] || c.defaultValue || "")}" />
    </div>
  `).join("");

  openModal({
    title: existing ? "Cập nhật Nhân khẩu" : "Thêm Nhân khẩu",
    bodyHtml: `
      <div class="field-grid">
        <div class="field-box">
          <label>Mã hộ *</label>
          <input type="text" id="mNkHh" class="glass-input" value="${esc(existing?.householdCode || householdCode || "")}" />
        </div>
        <div class="field-box">
          <label>Họ và tên *</label>
          <input type="text" id="mNkName" class="glass-input" value="${esc(existing?.fullName || "")}" />
        </div>
        <div class="field-box">
          <label>Quan hệ với chủ hộ</label>
          <input type="text" id="mNkRel" class="glass-input" value="${esc(existing?.relation || "")}" placeholder="Chủ hộ / Vợ / Con..." />
        </div>
        <div class="field-box">
          <label>Ngày sinh</label>
          <input type="date" id="mNkDob" class="glass-input" value="${esc(existing?.dob || "")}" />
        </div>
        <div class="field-box">
          <label>Giới tính</label>
          <select id="mNkGender" class="glass-input">
            <option value="Nam" ${existing?.gender === "Nam" ? "selected" : ""}>Nam</option>
            <option value="Nữ" ${existing?.gender === "Nữ" ? "selected" : ""}>Nữ</option>
          </select>
        </div>
        <div class="field-box">
          <label>Số CCCD / Định danh cá nhân</label>
          <input type="text" id="mNkIdCard" class="glass-input" value="${esc(existing?.idCard || "")}" />
        </div>
        <div class="field-box">
          <label>Số điện thoại (SĐT)</label>
          <input type="text" id="mNkPhone" class="glass-input" value="${esc(existing?.phone || "")}" />
        </div>
        <div class="field-box">
          <label>Tình trạng cư trú</label>
          <select id="mNkStatus" class="glass-input">
            ${["Thường trú", "Tạm trú", "Tạm vắng"].map(s =>
              `<option value="${s}" ${existing?.residencyStatus === s ? "selected" : ""}>${s}</option>`
            ).join("")}
          </select>
        </div>
        <div class="field-box">
          <label>Nghề nghiệp</label>
          <input type="text" id="mNkOcc" class="glass-input" value="${esc(existing?.occupation || "")}" />
        </div>
        <div class="field-box">
          <label>Đoàn thể / Đảng viên</label>
          <input type="text" id="mNkOrg" class="glass-input" value="${esc(existing?.organization || "")}" />
        </div>
        ${extraInputs}
        <div class="field-box span-2">
          <label>Ảnh chụp CCCD / Giấy tờ cư trú</label>
          <input type="file" id="mNkFile" accept="image/*" class="glass-input" />
        </div>
      </div>
    `,
    footHtml: `
      <button type="button" class="glass-btn" onclick="closeModal()">Hủy</button>
      <button type="button" class="glass-btn accent-btn" id="btnSaveNkModal">Lưu nhân khẩu</button>
    `
  });

  document.getElementById("mNkFile").onchange = e => {
    readFileAsDataUrl(e.target.files[0], dataUrl => {
      uploadedImg = dataUrl;
      showToast("Đã đính kèm ảnh giấy tờ");
    });
  };

  document.getElementById("btnSaveNkModal").onclick = () => {
    const hhCode = document.getElementById("mNkHh").value.trim();
    const fullName = document.getElementById("mNkName").value.trim();
    if (!hhCode || !fullName) return showToast("Vui lòng nhập Mã hộ và Họ tên");

    const extraCols = {};
    document.querySelectorAll(".m-extra-col").forEach(inp => {
      extraCols[inp.dataset.col] = inp.value.trim();
    });

    const rec = {
      id: existing?.id || "nk-" + Date.now(),
      residentCode: existing?.residentCode || "NK-" + String(state.residents.length + 1).padStart(3, "0"),
      householdCode: hhCode,
      fullName,
      relation: document.getElementById("mNkRel").value.trim(),
      dob: document.getElementById("mNkDob").value,
      gender: document.getElementById("mNkGender").value,
      idCard: document.getElementById("mNkIdCard").value.trim(),
      phone: document.getElementById("mNkPhone").value.trim(),
      residencyStatus: document.getElementById("mNkStatus").value,
      occupation: document.getElementById("mNkOcc").value.trim(),
      organization: document.getElementById("mNkOrg").value.trim(),
      docImage: uploadedImg,
      docLabel: uploadedImg ? `Giấy tờ — ${fullName}` : "",
      extraCols
    };

    if (existing) {
      state.residents = state.residents.map(r => r.id === existing.id ? rec : r);
    } else {
      state.residents.unshift(rec);
    }
    saveState();
    closeModal();
    renderAll();
    showToast("Đã lưu thông tin nhân khẩu");
  };
};

window.deleteResident = function(id) {
  if (!verifyPinIfNeeded("xóa nhân khẩu")) return;
  state.residents = state.residents.filter(r => r.id !== id);
  saveState();
  renderAll();
  showToast("Đã xóa nhân khẩu");
};

function openMovementModal() {
  let attImg = "";
  openModal({
    title: "Ghi Nhận Biến Động Nhân Khẩu",
    bodyHtml: `
      <div class="field-grid">
        <div class="field-box">
          <label>Kỳ báo cáo (MM/yyyy)</label>
          <input type="text" id="mvPeriod" class="glass-input" value="12/2026" />
        </div>
        <div class="field-box">
          <label>Ngày biến động</label>
          <input type="date" id="mvDate" class="glass-input" value="${new Date().toISOString().slice(0, 10)}" />
        </div>
        <div class="field-box">
          <label>Mã hộ *</label>
          <input type="text" id="mvHh" class="glass-input" placeholder="VD: HK-001" />
        </div>
        <div class="field-box">
          <label>Họ tên nhân khẩu *</label>
          <input type="text" id="mvName" class="glass-input" />
        </div>
        <div class="field-box span-2">
          <label>Loại biến động</label>
          <select id="mvType" class="glass-input">
            <option>Nhập khẩu / Sinh mới</option>
            <option>Chuyển đi / Xóa khẩu</option>
            <option>Đăng ký tạm trú</option>
            <option>Khai báo tạm vắng</option>
            <option>Qua đời</option>
          </select>
        </div>
        <div class="field-box span-2">
          <label>Lý do / Chi tiết</label>
          <input type="text" id="mvReason" class="glass-input" />
        </div>
        <div class="field-box span-2">
          <label>Giấy tờ đính kèm</label>
          <input type="file" id="mvFile" accept="image/*" class="glass-input" />
        </div>
      </div>
    `,
    footHtml: `
      <button type="button" class="glass-btn" onclick="closeModal()">Hủy</button>
      <button type="button" class="glass-btn accent-btn" id="btnSaveMv">Lưu biến động</button>
    `
  });
  document.getElementById("mvFile").onchange = e => readFileAsDataUrl(e.target.files[0], u => { attImg = u; });
  document.getElementById("btnSaveMv").onclick = () => {
    const hhCode = document.getElementById("mvHh").value.trim();
    const fullName = document.getElementById("mvName").value.trim();
    if (!hhCode || !fullName) return showToast("Vui lòng nhập Mã hộ và Họ tên");
    state.movements.unshift({
      id: "mv-" + Date.now(),
      period: document.getElementById("mvPeriod").value.trim(),
      date: document.getElementById("mvDate").value,
      householdCode: hhCode,
      fullName,
      type: document.getElementById("mvType").value,
      reason: document.getElementById("mvReason").value.trim(),
      attachment: attImg
    });
    saveState();
    closeModal();
    renderTab3();
    showToast("Đã ghi nhận biến động dân cư");
  };
}

function openFundModal() {
  let proofImg = "";
  openModal({
    title: "Ghi Nhận Đóng Góp Quỹ Cộng Đồng",
    bodyHtml: `
      <div class="field-grid">
        <div class="field-box">
          <label>Kỳ / Đợt thu</label>
          <input type="text" id="fdPeriod" class="glass-input" value="2026" />
        </div>
        <div class="field-box">
          <label>Mã hộ *</label>
          <input type="text" id="fdHh" class="glass-input" placeholder="VD: HK-001" />
        </div>
        <div class="field-box">
          <label>Chủ hộ</label>
          <input type="text" id="fdHead" class="glass-input" />
        </div>
        <div class="field-box">
          <label>Tên khoản quỹ</label>
          <input type="text" id="fdName" class="glass-input" value="Quỹ Khuyến học" />
        </div>
        <div class="field-box">
          <label>Số tiền (VNĐ)</label>
          <input type="number" id="fdAmount" class="glass-input" value="100000" />
        </div>
        <div class="field-box">
          <label>Trạng thái</label>
          <select id="fdStatus" class="glass-input">
            <option>Đã nộp</option>
            <option>Chưa nộp</option>
          </select>
        </div>
        <div class="field-box span-2">
          <label>Ảnh chuyển khoản</label>
          <input type="file" id="fdFile" accept="image/*" class="glass-input" />
        </div>
      </div>
    `,
    footHtml: `
      <button type="button" class="glass-btn" onclick="closeModal()">Hủy</button>
      <button type="button" class="glass-btn accent-btn" id="btnSaveFd">Lưu đóng góp</button>
    `
  });
  document.getElementById("fdFile").onchange = e => readFileAsDataUrl(e.target.files[0], u => { proofImg = u; });
  document.getElementById("btnSaveFd").onclick = () => {
    const hhCode = document.getElementById("fdHh").value.trim();
    if (!hhCode) return showToast("Vui lòng nhập Mã hộ");
    const matchedHh = state.households.find(h => h.householdCode === hhCode);
    state.funds.unshift({
      id: "fd-" + Date.now(),
      period: document.getElementById("fdPeriod").value.trim(),
      householdCode: hhCode,
      headName: document.getElementById("fdHead").value.trim() || matchedHh?.headName || "",
      fundName: document.getElementById("fdName").value.trim(),
      amount: Number(document.getElementById("fdAmount").value || 0),
      status: document.getElementById("fdStatus").value,
      paidDate: new Date().toISOString().slice(0, 10),
      proofImage: proofImg
    });
    saveState();
    closeModal();
    renderTab3();
    showToast("Đã lưu khoản đóng góp quỹ");
  };
}

function openNoticeModal() {
  openModal({
    title: "Tạo Thông Báo & Lịch Sinh Hoạt",
    bodyHtml: `
      <div class="field-grid">
        <div class="field-box span-2">
          <label>Tiêu đề thông báo *</label>
          <input type="text" id="ntTitle" class="glass-input" placeholder="VD: Lịch tiêm chủng / Khám NVQS / Họp thôn" />
        </div>
        <div class="field-box span-2">
          <label>Ngày diễn ra</label>
          <input type="date" id="ntDate" class="glass-input" value="${new Date().toISOString().slice(0, 10)}" />
        </div>
        <div class="field-box span-2">
          <label>Nội dung chi tiết</label>
          <textarea id="ntDetail" rows="4" class="glass-input"></textarea>
        </div>
      </div>
    `,
    footHtml: `
      <button type="button" class="glass-btn" onclick="closeModal()">Hủy</button>
      <button type="button" class="glass-btn accent-btn" id="btnSaveNt">Đăng thông báo</button>
    `
  });
  document.getElementById("btnSaveNt").onclick = () => {
    const title = document.getElementById("ntTitle").value.trim();
    if (!title) return showToast("Vui lòng nhập tiêu đề thông báo");
    state.notices.unshift({
      id: "nt-" + Date.now(),
      title,
      date: document.getElementById("ntDate").value,
      detail: document.getElementById("ntDetail").value.trim()
    });
    saveState();
    closeModal();
    renderTab4();
    showToast("Đã đăng thông báo cộng đồng");
  };
}

function openAuthModal() {
  openModal({
    title: "Tài Khoản & Phân Quyền (Tai_Khoan)",
    bodyHtml: `
      <div class="field-grid">
        <div class="field-box span-2">
          <label>Chọn tài khoản đăng nhập nhanh</label>
          <select id="authAccSelect" class="glass-input">
            ${state.accounts.map(a => `<option value="${esc(a.id)}">${esc(a.fullName)} — ${esc(a.role)} (${esc(a.username)})</option>`).join("")}
            <option value="GUEST">Khách tra cứu (Chỉ xem)</option>
          </select>
        </div>
        <div class="field-box">
          <label>Mật khẩu</label>
          <input type="password" id="authPassInput" class="glass-input" placeholder="Nhập mật khẩu..." />
        </div>
        <div class="field-box">
          <label>Khóa mã PIN khi sửa/xóa (ADMIN_ROOT)</label>
          <select id="authPinToggle" class="glass-input">
            <option value="true" ${state.config.pinLockEnabled ? "selected" : ""}>Bật yêu cầu mã PIN</option>
            <option value="false" ${!state.config.pinLockEnabled ? "selected" : ""}>Tắt mã PIN</option>
          </select>
        </div>
        <div class="field-box span-2">
          <button type="button" class="glass-btn" id="btnOtpRecover">✉️ Gửi mã OTP khôi phục mật khẩu qua email</button>
        </div>
      </div>
    `,
    footHtml: `
      <button type="button" class="glass-btn" onclick="closeModal()">Đóng</button>
      <button type="button" class="glass-btn accent-btn" id="btnDoLogin">Áp dụng phiên</button>
    `
  });

  document.getElementById("btnOtpRecover").onclick = () => {
    const accId = document.getElementById("authAccSelect").value;
    const acc = state.accounts.find(a => a.id === accId);
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    showToast(`Mã OTP khôi phục (${otp}) đã gửi tới ${acc?.email || "email quản trị"}`);
  };

  document.getElementById("btnDoLogin").onclick = () => {
    const selVal = document.getElementById("authAccSelect").value;
    state.config.pinLockEnabled = document.getElementById("authPinToggle").value === "true";

    if (selVal === "GUEST") {
      state.session = { role: "VIEWER", username: "guest", fullName: "Khách tra cứu", assignedArea: "" };
      saveState();
      closeModal();
      renderAll();
      showToast("Đang ở chế độ Tra cứu (Chỉ xem)");
      return;
    }

    const acc = state.accounts.find(a => a.id === selVal);
    const pass = document.getElementById("authPassInput").value;
    if (acc && pass && pass !== acc.password) {
      return showToast("Mật khẩu không đúng");
    }

    state.session = {
      role: acc.role,
      username: acc.username,
      fullName: acc.fullName,
      assignedArea: acc.assignedArea || ""
    };
    saveState();
    closeModal();
    renderAll();
    showToast(`Đã đăng nhập: ${acc.fullName}`);
  };
}

function openSyncModal() {
  openModal({
    title: "Cấu Hình Đồng Bộ Cloudflare Pages Function & Google Sheets",
    bodyHtml: `
      <div class="field-grid">
        <div class="field-box span-2">
          <label>Cloudflare Pages Function Endpoint (api.js)</label>
          <input type="text" id="cfgApiEndpoint" class="glass-input" value="${esc(state.config.apiEndpoint || "/api")}" />
        </div>
        <div class="field-box span-2">
          <label>Google Apps Script Web App URL (dự phòng khi chạy trực tiếp)</label>
          <input type="text" id="cfgGasUrl" class="glass-input" value="${esc(state.config.gasUrl || "")}" placeholder="https://script.google.com/macros/s/.../exec" />
        </div>
        <div class="field-box">
          <label>Mã BIN Ngân hàng (VietQR)</label>
          <input type="text" id="cfgQrBin" class="glass-input" value="${esc(state.config.qrBankBin || "")}" placeholder="VD: 970422" />
        </div>
        <div class="field-box">
          <label>Số tài khoản nhận quỹ</label>
          <input type="text" id="cfgQrAcc" class="glass-input" value="${esc(state.config.qrAccountNo || "")}" />
        </div>
        <div class="field-box span-2">
          <label>Tên chủ tài khoản</label>
          <input type="text" id="cfgQrName" class="glass-input" value="${esc(state.config.qrAccountName || "")}" />
        </div>
      </div>
    `,
    footHtml: `
      <button type="button" class="glass-btn" onclick="closeModal()">Hủy</button>
      <button type="button" class="glass-btn" id="btnPushCloud">☁️ Đẩy dữ liệu lên Sync</button>
      <button type="button" class="glass-btn accent-btn" id="btnSaveSyncCfg">Lưu cấu hình</button>
    `
  });

  document.getElementById("btnSaveSyncCfg").onclick = () => {
    state.config.apiEndpoint = document.getElementById("cfgApiEndpoint").value.trim() || "/api";
    state.config.gasUrl = document.getElementById("cfgGasUrl").value.trim();
    state.config.qrBankBin = document.getElementById("cfgQrBin").value.trim();
    state.config.qrAccountNo = document.getElementById("cfgQrAcc").value.trim();
    state.config.qrAccountName = document.getElementById("cfgQrName").value.trim();
    saveState();
    closeModal();
    renderTab3();
    showToast("Đã lưu cấu hình đồng bộ & VietQR");
  };

  document.getElementById("btnPushCloud").onclick = async () => {
    const target = state.config.gasUrl || state.config.apiEndpoint;
    if (!target) return showToast("Chưa cấu hình điểm đồng bộ");
    try {
      await fetch(target, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "syncAll", state })
      });
      showToast("Đã gửi yêu cầu đồng bộ dữ liệu dân cư");
    } catch {
      showToast("Đã lưu cục bộ (chưa kết nối endpoint trực tuyến)");
    }
  };
}

function openAccountModal() {
  if (state.session.role !== "ADMIN_ROOT") return showToast("Chỉ Quản trị viên mới được cấp tài khoản");
  const areaOpts = `<option value="">Tất cả địa bàn</option>` +
    state.areas.map(a => `<option value="${esc(a.name)}">${esc(a.name)}</option>`).join("");

  openModal({
    title: "Cấp Tài Khoản Cán Bộ Phụ Trách",
    bodyHtml: `
      <div class="field-grid">
        <div class="field-box">
          <label>Họ tên cán bộ *</label>
          <input type="text" id="acFullName" class="glass-input" />
        </div>
        <div class="field-box">
          <label>Tên đăng nhập *</label>
          <input type="text" id="acUser" class="glass-input" />
        </div>
        <div class="field-box">
          <label>Mật khẩu (hỗ trợ số 0 đầu)</label>
          <input type="text" id="acPass" class="glass-input" value="0123" />
        </div>
        <div class="field-box">
          <label>Vai trò</label>
          <select id="acRole" class="glass-input">
            <option value="OFFICER">OFFICER (Cán bộ phụ trách xóm)</option>
            <option value="VIEWER">VIEWER (Chỉ xem)</option>
            <option value="ADMIN_ROOT">ADMIN_ROOT (Quản trị viên)</option>
          </select>
        </div>
        <div class="field-box span-2">
          <label>Địa bàn phụ trách</label>
          <select id="acArea" class="glass-input">${areaOpts}</select>
        </div>
      </div>
    `,
    footHtml: `
      <button type="button" class="glass-btn" onclick="closeModal()">Hủy</button>
      <button type="button" class="glass-btn accent-btn" id="btnSaveAcc">Tạo tài khoản</button>
    `
  });

  document.getElementById("btnSaveAcc").onclick = () => {
    const fullName = document.getElementById("acFullName").value.trim();
    const username = document.getElementById("acUser").value.trim();
    if (!fullName || !username) return showToast("Vui lòng nhập đầy đủ họ tên và tên đăng nhập");
    state.accounts.push({
      id: "acc-" + Date.now(),
      fullName,
      username,
      password: document.getElementById("acPass").value || "0123",
      pin: "",
      role: document.getElementById("acRole").value,
      assignedArea: document.getElementById("acArea").value,
      email: ""
    });
    saveState();
    closeModal();
    renderTab5();
    showToast("Đã thêm tài khoản cán bộ");
  };
}

function renderAll() {
  updateBanner();
  renderTab1();
  renderTab2();
  renderTab3();
  renderTab4();
  renderTab5();
}

function bindEvents() {
  document.getElementById("btnThemeToggle").onclick = toggleTheme;
  document.getElementById("btnOpenSyncModal").onclick = openSyncModal;
  document.getElementById("btnOpenAuthModal").onclick = openAuthModal;

  document.querySelectorAll(".dock-item").forEach(btn => {
    btn.onclick = () => setTab(Number(btn.dataset.goto));
  });

  // Swipe gesture on stage
  let touchStartX = 0;
  let touchStartY = 0;
  const stage = document.getElementById("tabStage");
  stage.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });
  stage.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && activeTab < 4) setTab(activeTab + 1);
      if (dx > 0 && activeTab > 0) setTab(activeTab - 1);
    }
  }, { passive: true });

  // Tab 1 filters
  document.getElementById("hhSearchInput").oninput = renderTab1;
  document.getElementById("hhAreaFilter").onchange = renderTab1;
  document.getElementById("hhCategoryFilter").onchange = renderTab1;
  document.getElementById("btnAddHousehold").onclick = () => openHouseholdModal();

  // Tab 2 actions
  document.getElementById("sumSearchInput").oninput = renderTab2;
  document.getElementById("sumTagFilter").onchange = renderTab2;
  document.getElementById("btnAddCustomColTop").onclick = promptAddCustomColumn;
  document.getElementById("btnExportSummaryCsv").onclick = () => {
    downloadCsv("tong-hop-dan-cu.csv", buildCsvContent(state.residents));
    showToast("Đã xuất file CSV mở trên Excel");
  };
  document.getElementById("btnSaveSnapshot").onclick = () => {
    const period = document.getElementById("snapshotPeriodInput").value.trim() ||
      `Kỳ ${new Date().getMonth() + 1}/${new Date().getFullYear()}`;
    state.snapshots.unshift({
      id: "snap-" + Date.now(),
      period,
      savedAt: new Date().toLocaleString("vi-VN"),
      totalResidents: state.residents.length,
      totalHouseholds: state.households.length,
      rows: structuredClone(state.residents)
    });
    saveState();
    renderTab2();
    showToast(`Đã lưu chốt kỳ "${period}"`);
  };

  // Tab 3 actions
  document.getElementById("movMonthFilter").oninput = renderTab3;
  document.getElementById("movTypeFilter").onchange = renderTab3;
  document.getElementById("btnOpenMovementModal").onclick = openMovementModal;
  document.getElementById("btnOpenFundModal").onclick = openFundModal;

  // Tab 4 actions
  document.getElementById("btnSaveCharter").onclick = () => {
    state.charter.title = document.getElementById("charterTitleInput").value.trim();
    state.charter.content = document.getElementById("charterBodyInput").value;
    saveState();
    showToast("Đã lưu Hương ước / Quy ước");
  };
  document.getElementById("btnCopyCharter").onclick = () => {
    const text = `📜 ${document.getElementById("charterTitleInput").value}

${document.getElementById("charterBodyInput").value}`;
    navigator.clipboard?.writeText(text);
    showToast("Đã sao chép Hương ước để gửi Zalo");
  };
  document.getElementById("btnOpenNoticeModal").onclick = openNoticeModal;

  // Tab 5 actions
  document.getElementById("btnAddCustomColConfig").onclick = promptAddCustomColumn;
  document.getElementById("btnAddAreaBtn").onclick = () => {
    if (state.session.role !== "ADMIN_ROOT") return showToast("Chỉ Quản trị viên mới được thêm địa bàn");
    const name = document.getElementById("newAreaNameInput").value.trim();
    const officer = document.getElementById("newAreaOfficerInput").value.trim();
    if (!name) return showToast("Vui lòng nhập tên Xóm / Tổ / Ngõ");
    state.areas.push({ name, officer });
    document.getElementById("newAreaNameInput").value = "";
    document.getElementById("newAreaOfficerInput").value = "";
    saveState();
    renderTab5();
    renderTab1();
    showToast("Đã thêm địa bàn");
  };
  document.getElementById("btnOpenAccountModal").onclick = openAccountModal;

  document.getElementById("btnBackupJson").onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `backup-dan-cu-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã tải tệp sao lưu JSON");
  };

  document.getElementById("restoreJsonInput").onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...structuredClone(DEFAULT_STATE), ...parsed };
        saveState();
        renderAll();
        showToast("Đã khôi phục dữ liệu từ JSON");
      } catch {
        showToast("Tệp JSON không hợp lệ");
      }
    };
    reader.readAsText(file, "utf-8");
    e.target.value = "";
  };

  document.getElementById("btnCloseModal").onclick = closeModal;
  document.getElementById("modalBackdrop").onclick = e => {
    if (e.target.id === "modalBackdrop") closeModal();
  };
  document.getElementById("btnCloseLightbox").onclick = () => {
    document.getElementById("lightboxOverlay").classList.add("hidden");
  };
}

initTheme();
bindEvents();
renderAll();
