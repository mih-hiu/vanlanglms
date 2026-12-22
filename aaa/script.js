const weekSelect = document.getElementById("week");
const weekCaption = document.getElementById("weekCaption");
const scheduleBody = document.getElementById("scheduleBody");
const toast = document.getElementById("toast");
const modalBackdrop = document.getElementById("modalBackdrop");

for (let week = 1; week <= 20; week++) {
  const option = document.createElement("option");
  option.value = week;
  option.textContent = week;
  if (week === 20) option.selected = true;
  weekSelect.appendChild(option);
}

const courses = [
    // Thứ 2
    {
        day: 2,
        start: 10,
        end: 12,
        name: "Triết học - Lác-Lênin",
        code: "71POLP10013",
        group: "261_71POLP10013_12",
        room: "MS-TEAMS",
        teacher: "Võ Hồng Vân"
    },

    // Thứ 3
    {
        day: 3,
        start: 1,
        end: 3,
        name: "Lý thuyết truyền thông",
        code: "71COMM20013",
        group: "261_71COMM20013_07",
        room: "CS3.2.04.02",
        teacher: "Phạm Thu Hằng"
    },
    {
        day: 3,
        start: 4,
        end: 6,
        name: "Kỹ năng viết bài truyền thông",
        code: "71COMM20014",
        group: "261_71COMM20014_05",
        room: "CS3.F03.02",
        teacher: "Lê Thanh Sơn"
    },
    {
        day: 3,
        start: 7,
        end: 9,
        name: "Truyền thông số",
        code: "71COMM30015",
        group: "261_71COMM30015_06",
        room: "CS3.F03.01",
        teacher: "Nguyễn Khanh Linh"
    },

    // Thứ 4
    {
        day: 4,
        start: 1,
        end: 3,
        name: "Kinh tế học đại cương",
        code: "71ECON10212",
        group: "261_71ECON10212_15",
        room: "CS3.F03.05",
        teacher: "Phan Thị Hương Giang"
    },
    {
        day: 4,
        start: 10,
        end: 12,
        name: "Truyền thông số",
        code: "71COMM00019",
        group: "261_71COMM00019_06",
        room: "CS3.F08.02",
        teacher: "Nguyễn Thanh Tùng"
    },

    // Thứ 5
    {
        day: 5,
        start: 1,
        end: 3,
        name: "Kinh tế học đại cương",
        code: "71ECON10212",
        group: "261_71ECON10212_15",
        room: "CS3.F03.05",
        teacher: "Phan Thị Hương Giang"
    },
    {
        day: 5,
        start: 4,
        end: 6,
        name: "Thẩm mỹ truyền thông",
        code: "71PUBL20182",
        group: "261_71PUBL20182_29",
        room: "CS3.F04.03",
        teacher: "Nguyễn Anh Vũ"
    },
    {
        day: 5,
        start: 7,
        end: 9,
        name: "Nhập môn Truyền thông đa phương tiện",
        code: "71NMUS0263",
        group: "261_71NMUS0263_15",
        room: "CS3.F03.01",
        teacher: "Ngô Lê Đăng Quang"
    },

    // Thứ 6
    {
        day: 6,
        start: 1,
        end: 3,
        name: "Kỹ năng số",
        code: "71GIGI20012",
        group: "261_71GIGI20012_105",
        room: "CS3.F12.06",
        teacher: "Nguyễn Hậu Vinh"
    },
    {
        day: 6,
        start: 10,
        end: 12,
        name: "Quản trị nội dung số",
        code: "71COMM00020",
        group: "261_71COMM00020_05",
        room: "CS3.F07.03",
        teacher: "Trần Phương Thảo"
    },

    // Thứ 7
    {
        day: 7,
        start: 1,
        end: 3,
        name: "Nhập môn truyền thông",
        code: "71COMM30016",
        group: "261_71COMM30016_04",
        room: "CS3.F12.03",
        teacher: "Đỗ Quốc Bảo"
    },
    {
        day: 7,
        start: 4,
        end: 6,
        name: "Quay dựng video",
        code: "71COMM30017",
        group: "261_71COMM30017_04",
        room: "CS3.F03.02",
        teacher: "Hoàng Đức Anh"
    },
    {
        day: 7,
        start: 7,
        end: 9,
        name: "Sản xuất nội dung số",
        code: "71COMM30018",
        group: "261_71COMM30018_05",
        room: "CS3.F03.01",
        teacher: "Trần Phương Thảo"
    }
];

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function renderSchedule() {
  const selectedWeek = Number(weekSelect.value);
  scheduleBody.innerHTML = "";

  // Theo dõi các ô ngày đang được chiếm bởi môn học có rowspan.
  // Nếu không bỏ qua các ô này, trình duyệt sẽ tự đẩy cột sang phải.
  const occupiedUntil = Array(9).fill(0);

  for (let period = 1; period <= 14; period++) {
    const row = document.createElement("tr");

    const left = document.createElement("td");
    left.className = "period-cell";
    left.textContent = period;
    row.appendChild(left);

    for (let day = 2; day <= 8; day++) {
      if (occupiedUntil[day] >= period) {
        continue;
      }

      const cell = document.createElement("td");
      const course = courses.find(item => item.day === day && item.start === period);

      if (course) {
        const duration = course.end - course.start + 1;
        cell.rowSpan = duration;
        occupiedUntil[day] = course.end;

        const card = document.createElement("div");
        card.className = "class-card";
        card.innerHTML = `
          <strong>-Môn: ${course.name}<br>(${course.code})</strong><br>
          -Mã LHP: ${course.group}<br>
          -Phòng: ${course.room}<br>
          -Tiết: ${course.start}-${course.end}<br>
          -GV: ${course.teacher}`;
        card.addEventListener("click", () => openCourse(course));
        cell.appendChild(card);
      }

      row.appendChild(cell);
    }

    const right = document.createElement("td");
    right.className = "period-cell";
    right.textContent = period;
    row.appendChild(right);

    scheduleBody.appendChild(row);
  }

  const startDay = new Date(2027, 0, 18 + (selectedWeek - 20) * 7);
  const endDay = new Date(startDay);
  endDay.setDate(startDay.getDate() + 6);
  weekCaption.textContent = `Tuần ${selectedWeek}: từ ngày ${formatDate(startDay)} đến ngày ${formatDate(endDay)}`;
}

function formatDate(date) {
  return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;
}

function openCourse(course) {
  document.getElementById("modalTitle").textContent = course.name;
  document.getElementById("modalContent").innerHTML = `
    <p><b>Mã môn:</b> ${course.code}</p>
    <p><b>Mã lớp học phần:</b> ${course.group}</p>
    <p><b>Phòng:</b> ${course.room}</p>
    <p><b>Tiết:</b> ${course.start} - ${course.end}</p>
    <p><b>Giảng viên:</b> ${course.teacher}</p>`;
  modalBackdrop.classList.add("show");
}

weekSelect.addEventListener("change", renderSchedule);
document.getElementById("schoolYear").addEventListener("change", () => showToast("Đã đổi năm học (dữ liệu minh họa)."));
document.getElementById("semester").addEventListener("change", () => showToast("Đã đổi học kỳ (dữ liệu minh họa)."));

document.querySelectorAll(".menu-heading").forEach(button => {
  button.addEventListener("click", () => {
    const submenu = button.nextElementSibling;
    submenu.style.display = submenu.style.display === "none" ? "block" : "none";
    button.textContent = `${submenu.style.display === "none" ? "›" : "⌄"} ${button.textContent.slice(2)}`;
  });
});

document.querySelectorAll(".submenu a, .account-menu a, #tuitionLink").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showToast(link.dataset.message || link.textContent.trim() + " (bản mô phỏng)");
  });
});

const accountButton = document.getElementById("accountButton");
accountButton.addEventListener("click", () => {
  const menu = document.getElementById("accountMenu");
  menu.classList.toggle("open");
  accountButton.setAttribute("aria-expanded", menu.classList.contains("open"));
});

function closeModal() { modalBackdrop.classList.remove("show"); }
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalOk").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => { if (event.target === modalBackdrop) closeModal(); });

document.getElementById("weekView").addEventListener("click", () => {
  document.getElementById("weekView").classList.add("selected");
  document.getElementById("detailView").classList.remove("selected");
  showToast("Đang hiển thị thời khóa biểu tuần.");
});
document.getElementById("detailView").addEventListener("click", () => {
  document.getElementById("detailView").classList.add("selected");
  document.getElementById("weekView").classList.remove("selected");
  showToast("Chế độ Thứ - Tiết (bản minh họa).");
});

renderSchedule();
