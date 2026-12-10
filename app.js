(() => {
  "use strict";

  const pressItems = [
    {
      source: "Thanh Niên",
      date: "02/02/2020",
      title: "Thêm một công trình cải tiến chữ quốc ngữ: Chữ Việt Nam song song 4.0",
      category: "gioi-thieu",
      url: "https://thanhnien.vn/them-mot-cong-trinh-cai-tien-chu-quoc-ngu-chu-viet-nam-song-song-40-185921231.htm"
    },
    {
      source: "Kênh14",
      date: "01/04/2020",
      title: "Tiếng Việt không dấu chính thức được cấp bản quyền tác giả",
      category: "gioi-thieu",
      url: "https://kenh14.vn/tieng-viet-khong-dau-chinh-thuc-duoc-cap-ban-quyen-tac-gia-hy-vong-chu-moi-co-the-duoc-dua-vao-giang-day-cho-hoc-sinh-20200401131356346.chn"
    },
    {
      source: "Phụ Nữ Mới",
      date: "01/04/2020",
      title: "Chữ Việt Nam song song 4.0 được cấp bản quyền, sẽ công bố sau dịch Covid-19",
      category: "gioi-thieu",
      url: "https://phunumoi.net.vn/chu-viet-nam-song-song-40-duoc-cap-ban-quyen-se-duoc-chinh-thuc-cong-bo-sau-khi-het-dich-covid-19-d194742.html"
    },
    {
      source: "VTC News",
      date: "02/04/2020",
      title: "Tiếng Việt không dấu được cấp bản quyền, tác giả hy vọng có thể đưa vào học",
      category: "gioi-thieu",
      url: "https://vtcnews.vn/tieng-viet-khong-dau-duoc-cap-ban-quyen-tac-gia-hy-vong-chu-co-the-dua-vao-hoc-ar537432.html"
    },
    {
      source: "Tuổi Trẻ Online",
      date: "02/04/2020",
      title: "Chữ Việt song song: Sáng tạo đáng nể hay rắc rối, ‘đọc trẹo cả mồm’",
      category: "tranh-luan",
      url: "https://tuoitre.vn/chu-viet-song-song-sang-tao-dang-ne-hay-rac-roi-doc-treo-ca-mom-20200402185234968.htm"
    },
    {
      source: "aFamily",
      date: "02/04/2020",
      title: "Tiếng Việt không dấu bị phản ứng gay gắt, tác giả đề nghị chuyên gia thẩm định",
      category: "tranh-luan",
      url: "https://afamily.vn/tieng-viet-khong-dau-bi-doc-gia-phan-ung-gay-gat-tac-gia-len-tieng-chu-viet-cua-toi-nen-de-chuyen-gia-tham-dinh-20200401162759549.chn"
    },
    {
      source: "Diễn đàn Doanh nghiệp",
      date: "03/04/2020",
      title: "Bộ chữ Việt Nam song song 4.0: Có gì mà ầm ĩ!",
      category: "tranh-luan",
      url: "https://diendandoanhnghiep.vn/bo-chu-viet-nam-song-song-4-0-co-gi-ma-am-i-10056021.html"
    },
    {
      source: "VietnamNet",
      date: "03/04/2020",
      title: "Chữ viết tiếng Việt không dấu được công nhận bản quyền",
      category: "gioi-thieu",
      url: "https://vietnamnet.vn/chu-viet-tieng-viet-khong-dau-duoc-cong-nhan-ban-quyen-630311.html"
    },
    {
      source: "Phụ Nữ Today",
      date: "03/04/2020",
      title: "Dư luận phản đối kịch liệt bộ chữ Việt song song 4.0",
      category: "tranh-luan",
      url: "https://phunutoday.vn/du-luan-phan-doi-kich-liet-bo-chu-viet-song-song-40-doi-dua-tac-gia-di-cach-ly-vinh-vien-d247021.html"
    },
    {
      source: "Giáo dục & Thời đại",
      date: "07/04/2020",
      title: "‘Chữ Việt 4.0’: Ồn ào chuyện… cũ",
      category: "phan-bien",
      url: "https://giaoducthoidai.vn/chu-viet-40-on-ao-chuyen-cu-post266183.html"
    },
    {
      source: "Tiền Phong",
      date: "08/04/2020",
      title: "Cha đẻ bộ chữ: Dân mạng ném đá, giễu cợt, trêu chọc rất nhiều",
      category: "tranh-luan",
      url: "https://tienphong.vn/cha-de-bo-chu-viet-nam-song-song-40-dan-mang-nem-da-gieu-cot-treu-choc-rat-nhieu-post1228947.tpo"
    },
    {
      source: "Dân trí",
      date: "08/04/2020",
      title: "Bộ Giáo dục lên tiếng về tác phẩm Chữ Việt Nam song song 4.0 gây xôn xao",
      category: "tranh-luan",
      url: "https://dantri.com.vn/giao-duc/bo-giao-duc-len-tieng-ve-tac-pham-chu-viet-nam-song-song-40-gay-xon-xao-20200408201922031.htm"
    },
    {
      source: "Người Đô Thị",
      date: "08/04/2020",
      title: "Bộ chữ Việt Nam song song 4.0: Không có cơ sở khoa học, không thể áp dụng thực tiễn",
      category: "phan-bien",
      url: "https://nguoidothi.net.vn/bo-chu-viet-nam-song-song-4-0-khong-co-co-so-khoa-hoc-khong-the-ap-dung-thuc-tien-23134.html"
    },
    {
      source: "Tia Sáng",
      date: "08/04/2020",
      title: "Chữ Việt Nam song song 4.0: Không có cơ sở khoa học và không nên phổ biến",
      category: "phan-bien",
      url: "https://tiasang.com.vn/chu-viet-nam-song-song-4-0-khong-co-co-so-khoa-hoc-va-khong-nen-pho-bien-4972893.html"
    },
    {
      source: "Tiin",
      date: "08/04/2020",
      title: "Bộ Giáo dục chính thức lên tiếng về mong muốn đưa chữ mới vào giảng dạy",
      category: "tranh-luan",
      url: "https://tiin.vn/chuyen-muc/hoc/bo-giao-duc-chinh-thuc-len-tieng-ve-viec-tac-gia-chu-viet-nam-song-song-muon-dua-vao-truong-giang-day.html"
    },
    {
      source: "Lao Động",
      date: "09/04/2020",
      title: "Chữ VN song song 4.0: Xin đừng bàn đến nữa",
      category: "phan-bien",
      url: "https://laodong.vn/giao-duc/chu-vn-song-song-40-xin-dung-ban-den-nua-796990.ldo"
    },
    {
      source: "Thương hiệu & Công luận",
      date: "09/04/2020",
      title: "Bộ GD&ĐT nói gì về tác phẩm Chữ Việt Nam song song 4.0?",
      category: "tranh-luan",
      url: "https://thuonghieucongluan.com.vn/bo-gd-dt-noi-gi-ve-tac-pham-chu-viet-nam-song-song-4-0-a93623.html"
    },
    {
      source: "Truyền hình Nghệ An",
      date: "09/04/2020",
      title: "Bộ GD&ĐT không có chủ trương thay đổi chữ viết tiếng Việt",
      category: "tranh-luan",
      url: "https://truyenhinhnghean.vn/giao-duc/tin-tuc/202004/bo-giao-duc-va-dao-tao-khong-co-chu-truong-thay-doi-chu-viet-tieng-viet-8077199/"
    },
    {
      source: "Sức khỏe & Đời sống",
      date: "09/04/2020",
      title: "Bộ GD&ĐT chính thức lên tiếng về mong muốn đưa Chữ VN song song 4.0 vào giảng dạy",
      category: "tranh-luan",
      url: "https://giadinh.suckhoedoisong.vn/nong-bo-gddt-chinh-thuc-len-tieng-ve-mong-muon-dua-chu-vn-song-song-40-vao-giang-day-172200409080607326.htm"
    },
    {
      source: "Kevesko",
      date: "09/04/2020",
      title: "Bộ Giáo dục và Đào tạo lên tiếng về Chữ Việt Nam song song 4.0",
      category: "tranh-luan",
      url: "https://kevesko.vn/20200409/bo-giao-duc-va-dao-tao-len-tieng-ve-chu-viet-nam-song-song-40-8911541.html"
    },
    {
      source: "Pháp Luật Việt Nam",
      date: "14/04/2020",
      title: "Chữ VN song song 4.0 không có dấu: Chỉ là ‘trò đùa’ với tiếng Việt?",
      category: "phan-bien",
      url: "https://baophapluat.vn/chu-vn-song-song-40-khong-co-dau-chi-la-tro-dua-voi-tieng-viet-post341232.html"
    },
    {
      source: "Công an Nhân dân",
      date: "14/04/2020",
      title: "Không cá nhân nào cải tiến được tiếng Việt",
      category: "phan-bien",
      url: "https://cand.vn/khong-ca-nhan-nao-cai-tien-duoc-tieng-viet-post562229.html"
    },
    {
      source: "VOV",
      date: "30/04/2020",
      title: "Chữ Việt Nam song song 4.0: Thấy gì từ một đề xuất cải tiến chữ Quốc ngữ?",
      category: "phan-bien",
      url: "https://vov.vn/xa-hoi/chu-viet-nam-song-song-40-thay-gi-tu-mot-de-xuat-cai-tien-chu-quoc-ngu-1043557.vov"
    },
    {
      source: "Soha",
      date: "01/05/2020",
      title: "Chữ Việt Nam song song 4.0: Cải tiến chữ Quốc ngữ và thực tiễn",
      category: "phan-bien",
      url: "https://soha.vn/chu-viet-nam-song-song-40-cai-tien-chu-quoc-ngu-va-thuc-tien-20200501090023088.htm"
    },
    {
      source: "Luật sư Việt Nam",
      date: "05/01/2021",
      title: "Bộ GD&ĐT chính thức lên tiếng về tác phẩm Chữ VN song song 4.0",
      category: "tranh-luan",
      url: "https://lsvn.vn/bo-gdt-chinh-thuc-len-tieng-ve-tac-pham-chu-vn-song-song-4-0-a34206.html"
    },
    {
      source: "VietTimes",
      date: "18/02/2021",
      title: "Các tác giả CVNSS4.0 tham vọng chinh phục hàng chục triệu người dùng",
      category: "phat-trien",
      url: "https://viettimes.vn/cac-tac-gia-cua-chu-viet-nam-song-song-40-tham-vong-chinh-phuc-hang-chuc-trieu-nguoi-dung-post143105.html"
    },
    {
      source: "Người Đưa Tin",
      date: "2021",
      title: "Tác giả Chữ Việt Nam song song 4.0 tham vọng chinh phục cả nước",
      category: "phat-trien",
      url: "https://www.nguoiduatin.vn/tac-gia-chu-viet-nam-song-song-40-tham-vong-chinh-phuc-ca-nuoc-204506547.htm"
    },
    {
      source: "Quản Trị Mạng",
      date: "25/04/2021",
      title: "Cách chuyển Chữ Quốc Ngữ sang Chữ VN song song 4.0",
      category: "phat-trien",
      url: "https://quantrimang.com/cong-nghe/chuyen-chu-quoc-ngu-sang-chu-vn-song-song-4-0-180556"
    },
    {
      source: "Kiến Thức",
      date: "09/04/2020",
      title: "PGS Bùi Hiền: Người Việt chỉ thích vùi dập, chê bai?",
      category: "tranh-luan",
      url: "https://kienthuc.net.vn/chu-viet-nam-song-song-40-pgs-bui-hien-nguoi-viet-chi-thich-vui-dap-che-bai-post642317.html"
    },
    {
      source: "CafeBiz",
      date: "04/12/2023",
      title: "CVNSS4.0 tiếp tục phát triển thành ngôn ngữ Bila: Nhóm tác giả nói gì?",
      category: "phat-trien",
      url: "https://cafebiz.vn/chu-viet-nam-song-song-40-gay-bao-mot-thoi-tiep-tuc-phat-trien-thanh-ngon-ngu-bila-nhom-tac-gia-noi-gi-176231204075106427.chn"
    }
  ];

  const categoryLabels = {
    "gioi-thieu": "Giới thiệu",
    "tranh-luan": "Tranh luận",
    "phan-bien": "Phản biện",
    "phat-trien": "Phát triển"
  };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  function escapeText(value) {
    const node = document.createElement("span");
    node.textContent = value;
    return node.innerHTML;
  }

  function renderPress() {
    const list = $("#press-list");
    const query = $("#press-search").value.trim().toLocaleLowerCase("vi");
    const category = $("#press-filter").value;
    const items = pressItems.filter((item) => {
      const haystack = `${item.source} ${item.title}`.toLocaleLowerCase("vi");
      return (!query || haystack.includes(query)) && (category === "all" || item.category === category);
    });

    $("#press-count").textContent = `${items.length} kết quả`;
    if (!items.length) {
      list.innerHTML = '<p class="empty-state">Không tìm thấy bài viết phù hợp. Hãy thử từ khóa khác.</p>';
      return;
    }

    list.innerHTML = items.map((item) => {
      const originalIndex = pressItems.indexOf(item) + 1;
      return `
        <a class="press-card" href="${escapeText(item.url)}" target="_blank" rel="noopener">
          <span class="press-index">${String(originalIndex).padStart(2, "0")}</span>
          <strong class="press-source">${escapeText(item.source)}</strong>
          <span class="press-title">${escapeText(item.title)}</span>
          <span class="press-meta"><time>${escapeText(item.date)}</time><i class="press-tag">${categoryLabels[item.category]}</i></span>
          <span class="press-arrow" aria-hidden="true">↗</span>
        </a>`;
    }).join("");
  }

  function setupPress() {
    const search = $("#press-search");
    const filter = $("#press-filter");
    search.addEventListener("input", renderPress);
    filter.addEventListener("change", renderPress);
    renderPress();
  }

  function setupConverter() {
    const api = window.CVNSSConverter;
    const input = $("#converter-input");
    const output = $("#converter-output");
    const status = $("#audit-status");
    const label = $("#input-label");
    const modeButtons = $$(".segmented button");
    let mode = "cqn";

    if (!api) {
      status.classList.add("error");
      status.querySelector("span").textContent = "Không thể tải bộ chuyển đổi";
      output.value = "Bộ chuyển đổi chưa sẵn sàng.";
      return;
    }

    const test = api.selfTest();
    status.classList.add(test.ok ? "ready" : "error");
    status.querySelector("span").textContent = test.ok
      ? `Bộ máy ${api.VERSION} · tự kiểm thử ${test.tests}/${test.tests} đạt`
      : `Bộ tự kiểm thử phát hiện ${test.failures.length} lỗi`;

    const heroResult = api.fromCqn("Tiếng Việt thời công nghệ số");
    $("#hero-code").textContent = heroResult.cvss;

    function convert() {
      if (!input.value.trim()) {
        output.value = "";
        return;
      }
      const result = mode === "cqn" ? api.fromCqn(input.value) : api.fromCvss(input.value);
      output.value = mode === "cqn" ? result.cvss : result.cqn;
    }

    function setMode(nextMode, swapContent = false) {
      if (swapContent) {
        const previousOutput = output.value;
        input.value = previousOutput || input.value;
      }
      mode = nextMode;
      modeButtons.forEach((button) => { const active = button.dataset.mode === mode; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
      label.textContent = mode === "cqn" ? "Nhập Chữ Quốc Ngữ" : "Nhập CVNSS4.0";
      input.setAttribute("aria-label", label.textContent);
      convert();
    }

    input.addEventListener("input", convert);
    modeButtons.forEach((button) => button.addEventListener("click", () => setMode(button.dataset.mode)));
    $("#swap-button").addEventListener("click", () => setMode(mode === "cqn" ? "cvss" : "cqn", true));
    $("#copy-button").addEventListener("click", async (event) => {
      const button = event.currentTarget;
      if (!output.value) return;
      try {
        await navigator.clipboard.writeText(output.value);
      } catch (_error) {
        output.removeAttribute("readonly");
        output.select();
        document.execCommand("copy");
        output.setAttribute("readonly", "");
      }
      button.textContent = "Đã chép ✓";
      window.setTimeout(() => { button.textContent = "Sao chép"; }, 1500);
    });
    setMode(mode);
  }

  function setupTheme() {
    const root = document.documentElement;
    let stored;
    try { stored = localStorage.getItem("cvnss-theme-encyclopedia"); } catch (_) {}
    root.dataset.theme = stored === "dark" ? "dark" : "light";
    $(".theme-toggle").addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("cvnss-theme-encyclopedia", root.dataset.theme); } catch (_) {}
    });
  }

  function setupNavigation() {
    const header = $(".site-header");
    const toggle = $(".nav-toggle");
    const nav = $(".primary-nav");
    const backToTop = $(".back-to-top");
    const links = $$(".primary-nav a");

    function closeMenu() {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }

    toggle.addEventListener("click", () => {
      const open = !nav.classList.contains("open");
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
    });
    links.forEach((link) => link.addEventListener("click", closeMenu));

    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle("scrolled", y > 20);
      backToTop.classList.toggle("show", y > 700);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    onScroll();

    const sections = links.map((link) => $(link.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const activeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        });
      }, { rootMargin: "-30% 0px -62%", threshold: 0 });
      sections.forEach((section) => activeObserver.observe(section));
    }
  }

  function setupReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8%", threshold: .08 });
    items.forEach((item) => observer.observe(item));
  }

  function init() {
    setupTheme();
    setupNavigation();
    // Encyclopedia layout is visible immediately; no reveal animation.
    setupPress();
    setupConverter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
