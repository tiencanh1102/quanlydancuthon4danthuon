const STORAGE_KEY = "qldc_residents_v1";
const CONFIG_KEY = "qldc_webhook_url_v1";

const SAMPLE_DATA = [
  {
    id: "rk-101",
    householdCode: "HK-001",
    fullName: "Nguyễn Văn Minh",
    idCard: "025090001122",
    dob: "1978-05-14",
    gender: "Nam",
    relation: "Chủ hộ",
    area: "Thôn 1",
    status: "Thường trú",
    address: "Xóm Ao Sen, Thôn 1",
    note: "Hộ gốc"
  },
  {
    id: "rk-102",
    householdCode: "HK-001",
    fullName: "Trần Thị Lan",
    idCard: "025182003344",
    dob: "1982-09-20",
    gender: "Nữ",
    relation: "Vợ",
    area: "Thôn 1",
    status: "Thường trú",
    address: "Xóm Ao Sen, Thôn 1",
    note: ""
  },
  {
    id: "rk-103",
    householdCode: "HK-002",
    fullName: "Lê Hoàng Nam",
    idCard: "001199005566",
    dob: "1999-11-03",
    gender: "Nam",
    relation: "Chủ hộ",
    area: "Thôn 2",
    status: "Tạm trú",
    address: "Ngõ 4, Thôn 2",
    note: "Đăng ký tạm trú 12 tháng"
  }
];

let residents = loadResidents();
let webhookUrl = localStorage.getItem(CONFIG_KEY) || "";
let currentRole = "admin";

const els = {
  roleSelect: document.getElementById("roleSelect"),
  searchInput: document.getElementById("searchInput"),
  areaFilter: document.getElementById("areaFilter"),
  statusFilter: document.getElementById("statusFilter"),
  tableBody: document.getElementById("residentTableBody"),
  emptyState: document.getElementById("emptyState"),
  statTotal: document.getElementById("statTotal"),
  statHouseholds: document.getElementById("statHouseholds"),
  statPermanent: document.getElementById("statPermanent"),
  statTemp: document.getElementById("statTemp"),
  btnAddResident: document.getElementById("btnAddResident"),
  btnOpenConfig: document.getElementById("btnOpenConfig"),
  btnExportCsv: document.getElementById("btnExportCsv"),
  btnSyncNow: document.getElementById("btnSyncNow"),
  csvInput: document.getElementById("csvInput"),
  residentModal: document.getElementById("residentModal"),
  modalTitle: document.getElementById("modalTitle"),
  residentForm: document.getElementById("residentForm"),
  btnCloseModal: document.getElementById("btnCloseModal"),
  btnCancelModal: document.getElementById("btnCancelModal"),
  configModal: document.getElementById("configModal"),
  btnCloseConfig: document.getElementById("btnCloseConfig"),
  btnSaveConfig: document.getElementById("btnSaveConfig"),
  webhookUrlInput: document.getElementById("webhookUrlInput"),
  toast: document.getElementById("toast")
};

function loadResidents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_DATA));
      return [...SAMPLE_DATA];
    }
    return JSON.parse(raw);
  } catch {
    return [...SAMPLE_DATA];
  }
}

function saveResidents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(residents));
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => els.toast.classList.add("hidden"), 2800);
}

function applyPermissions() {
  const canEdit = currentRole === "admin" || currentRole === "editor";
  const canDelete = currentRole === "admin";
  els.btnAddResident.disabled = !canEdit;
  els.csvInput.disabled = !canEdit;
  document.querySelectorAll(".btn-edit").forEach(b => (b.disabled = !canEdit));
  document.querySelectorAll(".btn-delete").forEach(b => (b.disabled = !canDelete));
}

function refreshAreaOptions() {
  const areas = [...new Set(residents.map(r => (r.area || "").trim()).filter(Boolean))].sort();
  const prev = els.areaFilter.value;
  els.areaFilter.innerHTML = `<option value="">Tất cả khu vực / thôn</option>` +
    areas.map(a => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("");
  if (areas.includes(prev)) els.areaFilter.value = prev;
}

function updateStats(list) {
  const uniqueHouseholds = new Set(list.map(r => (r.householdCode || "").trim()).filter(Boolean));
  const permanentCount = list.filter(r => r.status === "Thường trú").length;
  const tempCount = list.filter(r => r.status === "Tạm trú" || r.status === "Tạm vắng").length;

  els.statTotal.textContent = list.length;
  els.statHouseholds.textContent = uniqueHouseholds.size;
  els.statPermanent.textContent = permanentCount;
  els.statTemp.textContent = tempCount;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function statusBadge(status) {
  if (status === "Thường trú") return `<span class="badge badge-thuongtru">Thường trú</span>`;
  if (status === "Tạm trú") return `<span class="badge badge-tamtru">Tạm trú</span>`;
  return `<span class="badge badge-tamvang">${escapeHtml(status || "Tạm vắng")}</span>`;
}

function render() {
  refreshAreaOptions();
  const q = els.searchInput.value.trim().toLowerCase();
  const area = els.areaFilter.value;
  const status = els.statusFilter.value;

  const filtered = residents.filter(r => {
    const matchArea = !area || r.area === area;
    const matchStatus = !status || r.status === status;
    const haystack = [r.householdCode, r.fullName, r.idCard, r.address, r.area, r.note]
      .join(" ")
      .toLowerCase();
    const matchSearch = !q || haystack.includes(q);
    return matchArea && matchStatus && matchSearch;
  });

  updateStats(residents);

  if (!filtered.length) {
    els.tableBody.innerHTML = "";
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");
  els.tableBody.innerHTML = filtered.map(r => `
    <tr>
      <td><strong>${escapeHtml(r.householdCode)}</strong></td>
      <td>${escapeHtml(r.fullName)}</td>
      <td>${escapeHtml(r.idCard)}</td>
      <td>${escapeHtml(r.dob)}</td>
      <td>${escapeHtml(r.gender)}</td>
      <td>${escapeHtml(r.relation)}</td>
      <td>${escapeHtml([r.area, r.address].filter(Boolean).join(" - "))}</td>
      <td>${statusBadge(r.status)}</td>
      <td>${escapeHtml(r.note)}</td>
      <td>
        <div class="action-btns">
          <button class="btn btn-ghost btn-sm btn-edit" onclick="openEdit('${r.id}')">Sửa</button>
          <button class="btn btn-danger btn-sm btn-delete" onclick="deleteResident('${r.id}')">Xóa</button>
        </div>
      </td>
    </tr>
  `).join("");

  applyPermissions();
}

function openAdd() {
  document.getElementById("editId").value = "";
  els.modalTitle.textContent = "Thêm nhân khẩu";
  els.residentForm.reset();
  els.residentModal.classList.remove("hidden");
}

window.openEdit = function(id) {
  const item = residents.find(r => r.id === id);
  if (!item) return;
  document.getElementById("editId").value = item.id;
  els.modalTitle.textContent = "Cập nhật nhân khẩu";
  document.getElementById("householdCode").value = item.householdCode || "";
  document.getElementById("fullName").value = item.fullName || "";
  document.getElementById("idCard").value = item.idCard || "";
  document.getElementById("dob").value = item.dob || "";
  document.getElementById("gender").value = item.gender || "Nam";
  document.getElementById("relation").value = item.relation || "";
  document.getElementById("area").value = item.area || "";
  document.getElementById("status").value = item.status || "Thường trú";
  document.getElementById("address").value = item.address || "";
  document.getElementById("note").value = item.note || "";
  els.residentModal.classList.remove("hidden");
};

window.deleteResident = function(id) {
  if (currentRole !== "admin") {
    showToast("Chỉ Quản trị viên mới có quyền xóa dữ liệu");
    return;
  }
  residents = residents.filter(r => r.id !== id);
  saveResidents();
  render();
  showToast("Đã xóa nhân khẩu");
};

els.residentForm.addEventListener("submit", e => {
  e.preventDefault();
  const id = document.getElementById("editId").value;
  const record = {
    id: id || "rk-" + Date.now(),
    householdCode: document.getElementById("householdCode").value.trim(),
    fullName: document.getElementById("fullName").value.trim(),
    idCard: document.getElementById("idCard").value.trim(),
    dob: document.getElementById("dob").value,
    gender: document.getElementById("gender").value,
    relation: document.getElementById("relation").value.trim(),
    area: document.getElementById("area").value.trim(),
    status: document.getElementById("status").value,
    address: document.getElementById("address").value.trim(),
    note: document.getElementById("note").value.trim()
  };

  if (id) {
    residents = residents.map(r => (r.id === id ? record : r));
    showToast("Đã cập nhật thông tin");
  } else {
    residents.unshift(record);
    showToast("Đã thêm nhân khẩu mới");
  }

  saveResidents();
  els.residentModal.classList.add("hidden");
  render();
});

els.btnExportCsv.addEventListener("click", () => {
  const headers = ["householdCode", "fullName", "idCard", "dob", "gender", "relation", "area", "status", "address", "note"];
  const lines = [
    headers.join(","),
    ...residents.map(r => headers.map(h => `"${String(r[h] || "").replace(/"/g, '""')}"`).join(","))
  ];
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "danh-sach-dan-cu.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Đã xuất file CSV");
});

els.csvInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const rows = reader.result.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (rows.length < 2) return showToast("File CSV trống hoặc thiếu dữ liệu");
    const imported = rows.slice(1).map((line, idx) => {
      const cols = line.split(",").map(c => c.replace(/^"|"$/g, "").replace(/""/g, '"').trim());
      return {
        id: "imp-" + Date.now() + "-" + idx,
        householdCode: cols[0] || "",
        fullName: cols[1] || "",
        idCard: cols[2] || "",
        dob: cols[3] || "",
        gender: cols[4] || "Nam",
        relation: cols[5] || "",
        area: cols[6] || "",
        status: cols[7] || "Thường trú",
        address: cols[8] || "",
        note: cols[9] || ""
      };
    }).filter(r => r.fullName);

    residents = [...imported, ...residents];
    saveResidents();
    render();
    showToast(`Đã nhập ${imported.length} nhân khẩu từ CSV`);
  };
  reader.readAsText(file, "utf-8");
  e.target.value = "";
});

els.btnOpenConfig.addEventListener("click", () => {
  els.webhookUrlInput.value = webhookUrl;
  els.configModal.classList.remove("hidden");
});

els.btnSaveConfig.addEventListener("click", () => {
  webhookUrl = els.webhookUrlInput.value.trim();
  localStorage.setItem(CONFIG_KEY, webhookUrl);
  els.configModal.classList.add("hidden");
  showToast("Đã lưu cấu hình đồng bộ");
});

els.btnSyncNow.addEventListener("click", async () => {
  if (!webhookUrl) {
    showToast("Vui lòng cấu hình Google Apps Script URL trước");
    return;
  }
  try {
    await fetch(webhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "sync", data: residents })
    });
    showToast("Đã gửi yêu cầu đồng bộ lên Google Sheets");
  } catch {
    showToast("Lỗi khi kết nối tới Web App URL");
  }
});

els.btnAddResident.addEventListener("click", openAdd);
els.btnCloseModal.addEventListener("click", () => els.residentModal.classList.add("hidden"));
els.btnCancelModal.addEventListener("click", () => els.residentModal.classList.add("hidden"));
els.btnCloseConfig.addEventListener("click", () => els.configModal.classList.add("hidden"));
els.searchInput.addEventListener("input", render);
els.areaFilter.addEventListener("change", render);
els.statusFilter.addEventListener("change", render);
els.roleSelect.addEventListener("change", e => {
  currentRole = e.target.value;
  applyPermissions();
  showToast(`Đang xem với quyền: ${e.target.options[e.target.selectedIndex].text}`);
});

render();
