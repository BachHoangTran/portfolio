/* ==========================================================================
   Trần Hoàng Bách — Interactive Portfolio Controller
   - Bilingual (VI / EN) & Dark/Light Mode
   - Flip-Card Lanyard Pass + Pointer Sway
   - Interactive 4-Step BA Workflow Explorer
   - Kinetic Laptop Showcase Stage + Lightbox Zoom + Synced Impact Bars
   - Sliding Filter Indicator (Skills & Certificates)
   - Copy Toast
   ========================================================================== */

const TRANSLATIONS = {
  vi: {
    page_title: "Trần Hoàng Bách — Portfolio | Thực tập sinh Business Analyst",
    skip_link: "Chuyển đến nội dung chính",
    nav_about: "Giới thiệu",
    nav_skills: "Kỹ năng",
    nav_projects: "Dự án",
    nav_experience: "Kinh nghiệm",
    nav_edu_cert: "Học vấn",
    nav_education: "Học vấn",
    nav_certificates: "Chứng chỉ",
    nav_contact: "Liên hệ",

    hero_badge: "Sẵn sàng cho vị trí Thực tập Business Analyst",
    hero_name: "Trần Hoàng Bách",
    hero_role_prefix: "Sinh viên năm 2 Kinh doanh số Toàn cầu (FTU) ·",
    hero_role_target: "Ứng viên Thực tập Business Analyst",
    hero_intro:
      "Phân tích dữ liệu, chuẩn hóa quy trình đối ngoại B2B và ứng dụng AI để chuyển hóa insight thành kế hoạch hành động cho doanh nghiệp.",
    hero_download_cv: "Tải CV (PDF)",
    hero_view_projects: "Khám phá dự án",
    hero_meta_school_label: "Học vấn",
    hero_meta_school_val: "ĐH Ngoại thương · K64",
    hero_meta_lang_label: "Ngoại ngữ",
    lanyard_role: "Senior Partnership Dev",
    lanyard_flip: "Lật thẻ ↻",
    lanyard_flip_back: "Quay lại ↻",
    lanyard_back_1: "Dẫn dắt 6 thành viên đối ngoại B2B tại AIESEC FHN",
    lanyard_back_2: "Google Colab · Claude · Vibe-coding · IELTS 7.0",

    about_title: "Nền tảng kinh doanh số & tư duy phân tích",
    about_statement:
      "Kết nối dữ liệu sạch, trực quan hóa thông tin và quy trình đối ngoại B2B để biến bài toán kinh doanh thành kế hoạch hành động khả thi.",
    wf_1: "01 Làm sạch",
    wf_2: "02 Phân nhóm",
    wf_3: "03 Trực quan",
    wf_4: "04 Hành động",
    about_p1:
      "Là sinh viên năm 2 khóa K64 ngành Kinh doanh số Toàn cầu tại Đại học Ngoại thương (GPA 3.36 / 4.0) và Lớp phó lớp hành chính, tôi rèn luyện đồng thời nền tảng quản trị số và trách nhiệm điều phối tập thể.",
    about_p2:
      "Tại AIESEC in Vietnam (Chi nhánh FHN) và dự án Dash for Impact, tôi phát triển từ vai trò Key Account Executive lên Senior Partnership Development Executive & B2B Sales Team Leader — trực tiếp dẫn dắt đội ngũ 6 thành viên, chuẩn hóa quy trình đối ngoại và làm việc cùng các đối tác doanh nghiệp.",
    about_p3:
      "Kết hợp kỹ năng làm sạch, phân nhóm và trực quan hóa dữ liệu từ cuộc thi Business Intelligence (Google Colab, Claude), bộ chứng chỉ MOS Office và tư duy vận hành kết hợp AI (Vibe-coding), tôi sẵn sàng đảm nhận vai trò Thực tập sinh Business Analyst.",
    fact_1: "Chung cuộc Business Intelligence — Mùa X (Đội Nguyễn Văn Mười)",
    fact_2: "Thành viên đội ngũ đối ngoại trực tiếp dẫn dắt tại AIESEC FHN",
    fact_3: "GPA ngành Kinh doanh số Toàn cầu — Đại học Ngoại thương",

    skills_title: "Công cụ, nghiệp vụ & ngôn ngữ",
    filter_all: "Tất cả",
    filter_data: "Dữ liệu & Số",
    filter_ops: "B2B & Vận hành",
    filter_lang: "Giao tiếp & Ngoại ngữ",
    skill_cat_1: "Dữ liệu & Công cụ số",
    skill_desc_1:
      "Làm sạch dữ liệu, tổng hợp bảng biểu, trực quan hóa thông tin và kết hợp AI tạo sản phẩm phù hợp đề án.",
    skill_cat_2: "Kinh doanh & Vận hành B2B",
    skill_desc_2:
      "Kinh nghiệm thực tế làm việc với doanh nghiệp, theo dõi quy trình đối ngoại và điều phối đội ngũ.",
    skill_cat_3: "Giao tiếp & Ngoại ngữ",
    skill_desc_3:
      "Trình bày ý tưởng mạch lạc trước đám đông, phối hợp nhóm hiệu quả và sử dụng tốt ngoại ngữ trong công việc.",
    meta_data_prep: "Làm sạch & Phân tích",
    meta_ai_assist: "Phân tích & Tạo sản phẩm",
    meta_collab: "Cộng tác trực tuyến",
    meta_vibe: "Tư duy vận hành + AI",
    meta_sponsor: "Negotiation",
    meta_tracking: "Process Tracking",
    meta_team_size: "5–6 thành viên",
    meta_stakeholder: "Xây dựng quan hệ",
    meta_pitch: "Trình bày ý tưởng",
    meta_cross: "Phối hợp mục tiêu chung",
    skill_b2b: "Đối ngoại doanh nghiệp (B2B)",
    skill_neg: "Đàm phán & Gọi tài trợ",
    skill_process: "Quản lý quy trình & tiến độ",
    skill_partner: "Phát triển đối tác",
    skill_lead: "Dẫn dắt đội nhóm",
    skill_comm: "Giao tiếp linh hoạt",
    skill_pres: "Thuyết trình trước đám đông",
    skill_team: "Làm việc nhóm",
    skill_cn: "Tiếng Trung",

    projects_title: "Dự án & cuộc thi tiêu biểu",
    projects_sub:
      "Chọn dự án bên dưới hoặc dùng phím mũi tên ← → để chuyển màn hình trình chiếu và số liệu chi tiết.",
    zoom_hint: "Phóng to",

    p1_badge: "Top 5 Chung cuộc",
    p1_team: "Đội Nguyễn Văn Mười",
    p1_title: "Cuộc thi Business Intelligence — Mùa X",
    p1_one:
      "Làm sạch, phân nhóm & trực quan hóa dữ liệu để rút ra kế hoạch hành động cho doanh nghiệp.",
    stack_cleaning: "Làm sạch dữ liệu",
    stack_viz: "Trực quan hóa",

    p2_badge: "Đang diễn ra · 2026",
    p2_role: "Senior Partnership Dev",
    p2_title: "Cuộc thi Sáng kiến Kinh doanh Bền vững 2026",
    p2_one: "Dẫn dắt 5 thành viên gọi tài trợ 30 triệu hiện kim & gần 6 tỷ đồng hiện vật.",
    stack_lead: "Dẫn dắt nhóm (5)",
    stack_b2b: "Đối ngoại B2B",
    stack_process: "Quản lý quy trình",
    stack_neg: "Đàm phán",

    p3_badge: "~15M Hiện kim · ~50M Hiện vật",
    p3_title: "Trại hè Kinh doanh Bền vững 2026",
    p3_one: "Trực tiếp làm việc doanh nghiệp, gọi tài trợ gần 15M hiện kim & gần 50M hiện vật.",
    stack_ka: "Key Account",

    p4_badge: "~150M Hiện vật",
    p4_title: "Cuộc thi Sáng kiến Kinh doanh Bền vững 2025",
    p4_one: "Mời gọi & đàm phán đối tác doanh nghiệp, đạt tài trợ hiện vật gần 150 triệu đồng.",
    stack_pres: "Thuyết trình",

    impact_kicker: "BA DATA SNAPSHOT · 2025–2026",
    impact_title: "Dấu ấn thực thi & kết quả tài trợ qua các dự án",
    impact_hint: "Nhấn vào từng cột để xem dự án",
    imp_name_4: "D4I Competition 2025",
    imp_val_4: "~150M Hiện vật",
    imp_name_3: "Bootcamp 2026",
    imp_val_3: "~15M Hiện kim · ~50M Hiện vật",
    imp_name_2: "D4I Competition 2026 (Lead 5)",
    imp_val_2: "30M Hiện kim · ~6B Hiện vật",
    imp_name_1: "Business Intelligence — Mùa X",
    imp_val_1: "Top 5 Chung cuộc",

    rail_hero: "Tổng quan",
    eyebrow_about: "01 · GIỚI THIỆU",
    eyebrow_skills: "02 · KỸ NĂNG CỐT LÕI",
    eyebrow_projects: "03 · DỰ ÁN & CUỘC THI",
    eyebrow_experience: "04 · KINH NGHIỆM",
    eyebrow_education: "05 · HỌC VẤN ĐẠI HỌC",
    eyebrow_certificates: "06 · CHỨNG CHỈ",
    eyebrow_contact: "07 · LIÊN HỆ",

    pillar_1_title: "Làm sạch & Cấu trúc hóa",
    pillar_1_sub: "Google Colab · Excel MOS 812",
    pillar_2_title: "Phân tích & Tối ưu quy trình",
    pillar_2_sub: "Claude · Vibe-coding · Tracking",
    pillar_3_title: "Đề xuất & Thuyết phục B2B",
    pillar_3_sub: "IELTS 7.0 · Partnership Execution",

    exp_title: "Kinh nghiệm làm việc & lãnh đạo",
    exp_lead:
      "Lộ trình phát triển từ thành viên phụ trách tài trợ B2B đến vai trò quản lý quy trình và dẫn dắt đội ngũ đối ngoại tại AIESEC in Vietnam (FHN Branch) và Dash for Impact.",
    exp_prog_1: "Key Account",
    exp_prog_2: "Team Leader (6)",
    exp1_date: "09/2026 – Hiện tại",
    exp1_tag: "Đang đảm nhiệm",
    exp1_role: "Senior Partnership Development Executive & B2B Sales Team Leader",
    exp1_b1: "Dẫn dắt và điều phối trực tiếp đội ngũ đối ngoại gồm 6 thành viên.",
    exp1_b2: "Theo dõi, giám sát quy trình và quản lý tiến độ xuyên suốt các hoạt động đối ngoại.",
    exp1_b3: "Trực tiếp tiếp cận và làm việc cùng doanh nghiệp để đồng hành, hỗ trợ dự án.",
    exp1_kpi_1: "6 thành viên",
    exp1_kpi_2: "Quản lý quy trình B2B",
    exp2_date: "11/2025 – 08/2026",
    exp2_tag: "10 tháng",
    exp2_role: "Key Account Executive & Sale B2B Executive",
    exp2_b1: "Kêu gọi tài trợ đạt 13 triệu đồng hiện kim cùng hiện vật với tổng giá trị gần 50 triệu đồng.",
    exp2_b2: "Trực tiếp mời gọi, đàm phán B2B và phối hợp cùng doanh nghiệp triển khai tài trợ dự án.",
    exp2_kpi_1: "13M Hiện kim",
    exp2_kpi_2: "~50M Hiện vật",

    edu_title: "Học vấn đại học",
    edu_school: "Trường Đại học Ngoại thương (FTU)",
    edu_major: "Cử nhân Kinh doanh số Toàn cầu (ĐHNNQT Kinh Doanh Số)",
    edu_h1: "Sinh viên năm 2 — Khóa K64",
    edu_h2: "Lớp phó lớp hành chính",
    edu_gpa_note: "Kinh doanh số Toàn cầu",

    cert_title: "Chứng chỉ ngoại ngữ & tin học",
    cert_filter_lang: "Ngoại ngữ",
    cert_filter_office: "Tin học MOS",
    cert_tag_lang: "Ngoại ngữ",
    cert_tag_cn: "Tiếng Trung",
    cert_hsk_sub: "Chứng chỉ HSK cấp 3",

    contact_title: "Sẵn sàng trao đổi cho cơ hội thực tập",
    contact_lead:
      "Rất mong được kết nối cùng anh/chị cho vị trí Thực tập sinh Business Analyst cũng như các dự án phân tích kinh doanh số.",
    contact_btn_email: "Gửi email",
    contact_email_label: "Email",
    contact_phone_label: "Số điện thoại",
    contact_address_label: "Địa chỉ",
    contact_address_val: "Tòa CT1, chung cư Nam Xa La, khu đô thị Xa La, Hà Đông, Hà Nội",
    btn_copy: "Sao chép",
    btn_copied: "Đã sao chép",
    copy_toast_msg: "Đã sao chép vào bộ nhớ tạm",

    footer_role: "Portfolio Thực tập sinh Business Analyst",
    footer_top: "Lên đầu trang ↑",

    modal_problem_label: "Bài toán",
    modal_contrib_label: "Đóng góp & Kết quả",
  },
  en: {
    page_title: "Trần Hoàng Bách — Portfolio | Business Analyst Intern",
    skip_link: "Skip to main content",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_experience: "Experience",
    nav_edu_cert: "Education",
    nav_education: "Education",
    nav_certificates: "Certificates",
    nav_contact: "Contact",

    hero_badge: "Open for Business Analyst Internship",
    hero_name: "Trần Hoàng Bách",
    hero_role_prefix: "Sophomore in Global Digital Business (FTU) ·",
    hero_role_target: "Business Analyst Intern Candidate",
    hero_intro:
      "Combining data cleaning, B2B process coordination, and AI-assisted workflows to turn raw datasets into actionable business plans.",
    hero_download_cv: "Download CV (PDF)",
    hero_view_projects: "Explore Projects",
    hero_meta_school_label: "Education",
    hero_meta_school_val: "Foreign Trade Univ. · K64",
    hero_meta_lang_label: "Languages",
    lanyard_role: "Senior Partnership Dev",
    lanyard_flip: "Flip pass ↻",
    lanyard_flip_back: "Front ↻",
    lanyard_back_1: "Leading 6 B2B partnership members at AIESEC FHN",
    lanyard_back_2: "Google Colab · Claude · Vibe-coding · IELTS 7.0",

    about_title: "Digital business foundation & analytical mindset",
    about_statement:
      "Connecting clean data, visual storytelling, and B2B partnership workflows to turn business challenges into actionable plans.",
    wf_1: "01 Clean",
    wf_2: "02 Group",
    wf_3: "03 Visualize",
    wf_4: "04 Act",
    about_p1:
      "As a second-year K64 student majoring in Global Digital Business at Foreign Trade University (3.36 / 4.0 GPA) and Class Vice Monitor, I pair digital business fundamentals with hands-on team coordination.",
    about_p2:
      "At AIESEC in Vietnam (FHN Branch) and Dash for Impact, I progressed from Key Account Executive to Senior Partnership Development Executive & B2B Sales Team Leader — leading 6 team members, tracking external relations workflows, and working directly with corporate partners.",
    about_p3:
      "Combining practical data cleaning and visualization from Business Intelligence competitions (Google Colab, Claude), MOS Office certifications, and AI-powered operational thinking (Vibe-coding), I am ready to contribute as a Business Analyst Intern.",
    fact_1: "Finalist ranking — Business Intelligence Season X (Team Nguyễn Văn Mười)",
    fact_2: "Partnership team members directly led at AIESEC FHN",
    fact_3: "Global Digital Business GPA — Foreign Trade University",

    skills_title: "Tools, operations & languages",
    filter_all: "All",
    filter_data: "Data & Digital",
    filter_ops: "B2B & Operations",
    filter_lang: "Communication",
    skill_cat_1: "Data & Digital Tools",
    skill_desc_1:
      "Data cleaning, structured grouping, visual charting, and combining AI tools with operational thinking for project deliverables.",
    skill_cat_2: "Business & B2B Operations",
    skill_desc_2:
      "Practical experience engaging corporate partners, tracking partnership workflows, and coordinating teams.",
    skill_cat_3: "Communication & Languages",
    skill_desc_3:
      "Clear public presentation, effective team collaboration, and multilingual communication in business settings.",
    meta_data_prep: "Cleaning & Analysis",
    meta_ai_assist: "AI-Assisted Output",
    meta_collab: "Online Collaboration",
    meta_vibe: "Operations + AI",
    meta_sponsor: "Negotiation",
    meta_tracking: "Process Tracking",
    meta_team_size: "5–6 members",
    meta_stakeholder: "Relationship Building",
    meta_pitch: "Idea Pitching",
    meta_cross: "Cross-functional",
    skill_b2b: "Business-to-Business (B2B)",
    skill_neg: "Negotiation & Sponsorship",
    skill_process: "Process & Timeline Tracking",
    skill_partner: "Partnership Development",
    skill_lead: "Team Leadership",
    skill_comm: "Flexible Communication",
    skill_pres: "Public Presentation",
    skill_team: "Teamwork",
    skill_cn: "Chinese",

    projects_title: "Featured projects & competitions",
    projects_sub:
      "Select any card below or use the ← → arrow keys to inspect different angles and outcomes.",
    zoom_hint: "Zoom",

    p1_badge: "Top 5 Overall",
    p1_team: "Team Nguyễn Văn Mười",
    p1_title: "Business Intelligence Competition — Season X",
    p1_one:
      "Cleaned, grouped, and visualized datasets to turn insights into business action plans.",
    stack_cleaning: "Data Cleaning",
    stack_viz: "Data Visualization",

    p2_badge: "Ongoing · 2026",
    p2_role: "Senior Partnership Dev",
    p2_title: "Sustainable Business Initiative Competition 2026",
    p2_one: "Led 5 members securing 30M VND cash and nearly 6B VND in-kind value.",
    stack_lead: "Team Leadership (5)",
    stack_b2b: "B2B Partnership",
    stack_process: "Process Tracking",
    stack_neg: "Negotiation",

    p3_badge: "~15M Cash · ~50M In-Kind",
    p3_title: "Sustainable Business Bootcamp 2026",
    p3_one: "Partnered with companies to raise nearly 15M cash and ~50M in-kind support.",
    stack_ka: "Key Account",

    p4_badge: "~150M In-Kind",
    p4_title: "Sustainable Business Initiative Competition 2025",
    p4_one: "Pitched and negotiated corporate sponsorships worth nearly 150M VND in-kind.",
    stack_pres: "Presentation",

    impact_kicker: "BA DATA SNAPSHOT · 2025–2026",
    impact_title: "Execution & sponsorship outcomes across programs",
    impact_hint: "Click any bar to inspect the project",
    imp_name_4: "D4I Competition 2025",
    imp_val_4: "~150M In-Kind",
    imp_name_3: "Bootcamp 2026",
    imp_val_3: "~15M Cash · ~50M In-Kind",
    imp_name_2: "D4I Competition 2026 (Lead 5)",
    imp_val_2: "30M Cash · ~6B In-Kind",
    imp_name_1: "Business Intelligence — Season X",
    imp_val_1: "Top 5 Overall",

    rail_hero: "Overview",
    eyebrow_about: "01 · ABOUT ME",
    eyebrow_skills: "02 · CORE CAPABILITIES",
    eyebrow_projects: "03 · PROJECTS & COMPETITIONS",
    eyebrow_experience: "04 · EXPERIENCE",
    eyebrow_education: "05 · EDUCATION",
    eyebrow_certificates: "06 · CERTIFICATIONS",
    eyebrow_contact: "07 · CONTACT",

    pillar_1_title: "Clean & Structure Data",
    pillar_1_sub: "Google Colab · Excel MOS 812",
    pillar_2_title: "Analyze & Optimize Flows",
    pillar_2_sub: "Claude · Vibe-coding · Tracking",
    pillar_3_title: "Pitch & Align B2B Partners",
    pillar_3_sub: "IELTS 7.0 · Partnership Execution",

    exp_title: "Work & leadership timeline",
    exp_lead:
      "Progression from B2B sponsorship execution to managing partnership workflows and leading an external relations team at AIESEC in Vietnam (FHN Branch) and Dash for Impact.",
    exp_prog_1: "Key Account",
    exp_prog_2: "Team Leader (6)",
    exp1_date: "09/2026 – Present",
    exp1_tag: "Current Role",
    exp1_role: "Senior Partnership Development Executive & B2B Sales Team Leader",
    exp1_b1: "Lead and coordinate a 6-member external relations team.",
    exp1_b2: "Directly monitor, observe, and manage partnership workflows and delivery timelines.",
    exp1_b3: "Directly approach and collaborate with corporate partners to support projects.",
    exp1_kpi_1: "6 Team Members",
    exp1_kpi_2: "B2B Workflow Ops",
    exp2_date: "11/2025 – 08/2026",
    exp2_tag: "10 Months",
    exp2_role: "Key Account Executive & Sale B2B Executive",
    exp2_b1: "Secured 13M VND in cash alongside in-kind sponsorships totaling nearly 50M VND.",
    exp2_b2: "Directly pitched, negotiated B2B sponsorships, and partnered with businesses on project execution.",
    exp2_kpi_1: "13M Cash",
    exp2_kpi_2: "~50M In-Kind",

    edu_title: "University education",
    edu_school: "Foreign Trade University (FTU)",
    edu_major: "Bachelor of Global Digital Business",
    edu_h1: "Sophomore — K64 Cohort",
    edu_h2: "Class Vice Monitor (Administrative Class)",
    edu_gpa_note: "Global Digital Business",

    cert_title: "Language & office certifications",
    cert_filter_lang: "Languages",
    cert_filter_office: "MOS Office",
    cert_tag_lang: "Language",
    cert_tag_cn: "Chinese",
    cert_hsk_sub: "HSK Level 3 Certificate",

    contact_title: "Ready to connect for internship opportunities",
    contact_lead:
      "Looking forward to discussing Business Analyst internship opportunities and digital business analytics projects.",
    contact_btn_email: "Send email",
    contact_email_label: "Email",
    contact_phone_label: "Phone",
    contact_address_label: "Address",
    contact_address_val: "CT1 Building, Nam Xa La Apartment, Xa La Urban Area, Ha Dong, Hanoi",
    btn_copy: "Copy",
    btn_copied: "Copied",
    copy_toast_msg: "Copied to clipboard",

    footer_role: "Business Analyst Intern Portfolio",
    footer_top: "Back to top ↑",

    modal_problem_label: "Problem",
    modal_contrib_label: "Role & Outcomes",
  },
};

const WORKFLOW_STEPS = [
  {
    tag: "Google Colab · Claude",
    vi: "Làm sạch dữ liệu thô được cung cấp trong cuộc thi Business Intelligence Mùa X, xử lý các điểm dữ liệu nhiễu trước khi phân tích.",
    en: "Cleaned raw competition datasets in Business Intelligence Season X using Google Colab and Claude before analysis.",
  },
  {
    tag: "Data Segmentation",
    vi: "Phân nhóm các tập dữ liệu cần thiết theo cấu trúc bài toán, chọn lọc các biến số trọng yếu cho đội Nguyễn Văn Mười.",
    en: "Grouped essential data segments aligned with the business prompt and isolated key metrics for Team Nguyễn Văn Mười.",
  },
  {
    tag: "Chart Visualization",
    vi: "Vẽ các bảng biểu trực quan từ dữ liệu đã chuẩn hóa và chỉ ra các dữ liệu quan trọng để hỗ trợ cả đội đánh giá xu hướng.",
    en: "Built visual charts from normalized data and flagged critical data points to help the team evaluate trends.",
  },
  {
    tag: "Top 5 Overall · Action Plan",
    vi: "Cùng đội thi rút ra insight từ bảng biểu và chuyển hóa insight đó thành kế hoạch hành động thực tế cho doanh nghiệp.",
    en: "Translated visual insights into concrete action plans for the case enterprise, achieving Top 5 overall.",
  },
];

const PROJECT_ORDER = ["bi-2026", "d4i-2026", "bootcamp-2026", "d4i-2025"];

const PROJECT_DETAILS = {
  "bi-2026": {
    image: "assets/images/stage-bi-2026.jpg",
    imageAlt: "Trần Hoàng Bách thuyết trình trên sân khấu chung kết Business Intelligence Mùa X",
    contain: false,
    year: "2026",
    vi: {
      badge: "Top 5 Chung cuộc",
      title: "Cuộc thi Business Intelligence — Mùa X",
      role: "Đội Nguyễn Văn Mười · Làm sạch & Trực quan hóa dữ liệu",
      problem:
        "Phân tích dữ liệu thực tế từ cuộc thi để rút ra insight và chuyển hóa thành kế hoạch hành động cho doanh nghiệp.",
      contribution:
        "Kết hợp Claude và Google Colab để làm sạch dữ liệu, phân nhóm các tập dữ liệu cần thiết, vẽ bảng biểu trực quan và chỉ ra các điểm dữ liệu trọng yếu giúp cả đội đạt Top 5 chung cuộc.",
      stack: ["Google Colab", "Claude", "Làm sạch dữ liệu", "Trực quan hóa"],
    },
    en: {
      badge: "Top 5 Overall",
      title: "Business Intelligence Competition — Season X",
      role: "Team Nguyễn Văn Mười · Data Cleaning & Visualization",
      problem:
        "Analyze competition datasets to uncover insights and translate them into actionable corporate plans.",
      contribution:
        "Combined Claude and Google Colab to clean raw data, group key segments, build visual charts, and highlight decisive metrics that helped the team reach Top 5 overall.",
      stack: ["Google Colab", "Claude", "Data Cleaning", "Data Visualization"],
    },
  },
  "d4i-2026": {
    image: "assets/images/stage-d4i-2026.jpg",
    imageAlt: "Đối tác Chiến lược Locket Việt Nam đồng hành cùng Cuộc thi Sáng kiến Kinh doanh Bền vững 2026",
    contain: true,
    year: "2026",
    vi: {
      badge: "Đang diễn ra · 2026",
      title: "Cuộc thi Sáng kiến Kinh doanh Bền vững 2026",
      role: "Senior Partnership Development Executive",
      problem:
        "Điều phối hoạt động đối ngoại doanh nghiệp quy mô lớn cho cuộc thi Sáng kiến Kinh doanh Bền vững 2026.",
      contribution:
        "Dẫn dắt team gồm 5 thành viên kêu gọi thành công 30 triệu đồng hiện kim và tổng giá trị hiện vật gần 6 tỷ đồng cho cuộc thi.",
      stack: ["Dẫn dắt nhóm (5)", "Đối ngoại B2B", "Quản lý quy trình", "Đàm phán"],
    },
    en: {
      badge: "Ongoing · 2026",
      title: "Sustainable Business Initiative Competition 2026",
      role: "Senior Partnership Development Executive",
      problem:
        "Coordinate large-scale corporate partnership outreach and workflow tracking for the 2026 competition.",
      contribution:
        "Led a 5-member team securing 30M VND in cash sponsorship and nearly 6B VND in total in-kind value.",
      stack: ["Team Leadership (5)", "B2B Partnership", "Process Tracking", "Negotiation"],
    },
  },
  "bootcamp-2026": {
    image: "assets/images/stage-bootcamp-2026.jpg",
    imageAlt: "Toàn cảnh hội trường chương trình Trại hè Kinh doanh Bền vững 2026",
    contain: false,
    year: "2026",
    vi: {
      badge: "~15M Hiện kim · ~50M Hiện vật",
      title: "Trại hè Kinh doanh Bền vững 2026",
      role: "Key Account Executive",
      problem:
        "Tìm kiếm, kết nối và duy trì nguồn tài trợ tài chính lẫn hiện vật từ doanh nghiệp đồng hành cho Trại hè Kinh doanh Bền vững 2026.",
      contribution:
        "Trực tiếp làm việc với các đối tác doanh nghiệp trong vai trò Key Account Executive, kêu gọi gần 15 triệu đồng hiện kim và hiện vật trị giá gần 50 triệu đồng.",
      stack: ["Key Account", "Đối ngoại B2B", "Đàm phán", "Google Workspace"],
    },
    en: {
      badge: "~15M Cash · ~50M In-Kind",
      title: "Sustainable Business Bootcamp 2026",
      role: "Key Account Executive",
      problem:
        "Source, pitch, and manage corporate financial and in-kind sponsorships for the 2026 Sustainable Business Bootcamp.",
      contribution:
        "Worked directly with corporate partners as Key Account Executive, securing nearly 15M VND in cash and up to 50M VND in in-kind value.",
      stack: ["Key Account", "B2B Sales", "Negotiation", "Google Workspace"],
    },
  },
  "d4i-2025": {
    image: "assets/images/stage-d4i-2025.jpg",
    imageAlt: "Các đội đạt giải tại Cuộc thi Sáng kiến Kinh doanh Bền vững 2025",
    contain: false,
    year: "2025",
    vi: {
      badge: "~150M Hiện vật",
      title: "Cuộc thi Sáng kiến Kinh doanh Bền vững 2025",
      role: "Key Account Executive",
      problem:
        "Xây dựng nguồn tài trợ hiện vật quy mô lớn phục vụ vận hành và giải thưởng cho Cuộc thi Sáng kiến Kinh doanh Bền vững 2025.",
      contribution:
        "Trực tiếp mời gọi, đàm phán và làm việc với doanh nghiệp trong vai trò Key Account Executive, kêu gọi tài trợ hiện vật lên đến gần 150 triệu đồng.",
      stack: ["Đối ngoại B2B", "Đàm phán", "Thuyết trình", "Microsoft Office"],
    },
    en: {
      badge: "~150M In-Kind",
      title: "Sustainable Business Initiative Competition 2025",
      role: "Key Account Executive",
      problem:
        "Secure substantial in-kind corporate sponsorships supporting operations and awards for the 2025 competition.",
      contribution:
        "Directly pitched and collaborated with corporate sponsors as Key Account Executive, securing nearly 150M VND in in-kind value.",
      stack: ["B2B Outreach", "Negotiation", "Presentation", "Microsoft Office"],
    },
  },
};

(function initDynamicPortfolio() {
  const htmlEl = document.documentElement;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const whEl = document.getElementById("wordHighlightStatement");
  const scrollProgress = document.getElementById("scrollProgress");
  const timelineWrap = document.getElementById("timelineWrap");
  const timelineRailFill = document.getElementById("timelineRailFill");
  const copyToast = document.getElementById("copyToast");

  let currentLang = localStorage.getItem("portfolio_lang") === "en" ? "en" : "vi";
  let currentTheme = localStorage.getItem("portfolio_theme") === "dark" ? "dark" : "light";
  let activeProjectIndex = 0;
  let activeWfStep = 0;
  let whWords = [];
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     1. Word-Highlight Statement Split
     ------------------------------------------------------------------------ */
  function buildWordHighlightSpans() {
    if (!whEl) return;
    const text = whEl.textContent.trim();
    const parts = text.split(/\s+/);
    whEl.textContent = "";
    whWords = parts.map((word, idx) => {
      const span = document.createElement("span");
      span.className = "wh-word";
      span.textContent = word;
      whEl.appendChild(span);
      if (idx < parts.length - 1) whEl.appendChild(document.createTextNode(" "));
      return span;
    });
    updateScrollMoments();
  }

  /* ------------------------------------------------------------------------
     2. Interactive 4-Step BA Workflow Explorer
     ------------------------------------------------------------------------ */
  const wfDetailTag = document.getElementById("wfDetailTag");
  const wfDetailText = document.getElementById("wfDetailText");

  function renderWorkflowStep(stepIdx) {
    activeWfStep = stepIdx;
    const step = WORKFLOW_STEPS[stepIdx];
    if (!step) return;
    if (wfDetailTag) wfDetailTag.textContent = step.tag;
    if (wfDetailText) wfDetailText.textContent = step[currentLang];
    document.querySelectorAll(".wf-tab").forEach((tab) => {
      const match = Number(tab.getAttribute("data-wf-step")) === stepIdx;
      tab.classList.toggle("is-active", match);
      tab.setAttribute("aria-selected", String(match));
    });
  }

  document.querySelectorAll(".wf-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      renderWorkflowStep(Number(tab.getAttribute("data-wf-step")));
    });
  });

  /* ------------------------------------------------------------------------
     3. Sliding Indicator Helper
     ------------------------------------------------------------------------ */
  function positionIndicator(bar) {
    if (!bar) return;
    const indicator = bar.querySelector(".filter-indicator");
    const activeTab = bar.querySelector(".filter-tab.is-active");
    if (!indicator || !activeTab) return;
    indicator.style.width = `${activeTab.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeTab.offsetLeft - 4}px)`;
  }

  /* ------------------------------------------------------------------------
     4. Laptop Showcase Stage + Synced Impact Bars
     ------------------------------------------------------------------------ */
  const stageCounter = document.getElementById("stageCounter");
  const stageViewport = document.getElementById("stageViewport");
  const stageImage = document.getElementById("stageImage");
  const ticketPanel = document.getElementById("ticketPanel");
  const ticketBadge = document.getElementById("ticketBadge");
  const ticketYear = document.getElementById("ticketYear");
  const ticketTitle = document.getElementById("ticketTitle");
  const ticketRole = document.getElementById("ticketRole");
  const ticketProblem = document.getElementById("ticketProblem");
  const ticketContrib = document.getElementById("ticketContrib");
  const ticketStack = document.getElementById("ticketStack");

  function renderStage(index, animate = true) {
    activeProjectIndex = (index + PROJECT_ORDER.length) % PROJECT_ORDER.length;
    const projectId = PROJECT_ORDER[activeProjectIndex];
    const data = PROJECT_DETAILS[projectId];
    if (!data) return;
    const copy = data[currentLang];

    if (animate && !prefersReduced && stageViewport && ticketPanel) {
      stageViewport.classList.remove("is-switching");
      ticketPanel.classList.remove("is-switching");
      void stageViewport.offsetWidth;
      stageViewport.classList.add("is-switching");
      ticketPanel.classList.add("is-switching");
    }

    if (stageCounter) {
      stageCounter.textContent = `0${activeProjectIndex + 1} / 0${PROJECT_ORDER.length}`;
    }

    if (data.image && stageImage) {
      stageImage.src = data.image;
      stageImage.alt = data.imageAlt;
      if (stageViewport) {
        stageViewport.classList.toggle("is-contain", Boolean(data.contain));
      }
    }

    if (ticketBadge) ticketBadge.textContent = copy.badge;
    if (ticketYear) ticketYear.textContent = data.year;
    if (ticketTitle) ticketTitle.textContent = copy.title;
    if (ticketRole) ticketRole.textContent = copy.role;
    if (ticketProblem) ticketProblem.textContent = copy.problem;
    if (ticketContrib) ticketContrib.textContent = copy.contribution;

    if (ticketStack) {
      ticketStack.innerHTML = "";
      copy.stack.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        ticketStack.appendChild(li);
      });
    }

    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("is-active", card.getAttribute("data-project-id") === projectId);
    });
    document.querySelectorAll(".impact-bar-item").forEach((bar) => {
      bar.classList.toggle("is-active", bar.getAttribute("data-jump-project") === projectId);
    });
  }

  /* ------------------------------------------------------------------------
     5. Lightbox Zoom for Laptop Screen
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");
  let lastFocused = null;

  function openLightbox() {
    if (!lightbox || !lightboxImg || !stageImage) return;
    lastFocused = document.activeElement;
    const projectId = PROJECT_ORDER[activeProjectIndex];
    const data = PROJECT_DETAILS[projectId];
    lightboxImg.src = stageImage.src;
    lightboxImg.alt = stageImage.alt;
    if (lightboxTitle && data) {
      lightboxTitle.textContent = data[currentLang].title;
    }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  if (stageViewport) {
    stageViewport.addEventListener("click", openLightbox);
  }
  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     6. Theme & Language Switching
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    htmlEl.setAttribute("lang", lang);
    localStorage.setItem("portfolio_lang", lang);

    const dict = TRANSLATIONS[lang];
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-label]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-lang-label") === lang);
    });

    buildWordHighlightSpans();
    renderWorkflowStep(activeWfStep);
    renderStage(activeProjectIndex, false);
    positionIndicator(document.getElementById("skillsFilterBar"));
    positionIndicator(document.getElementById("certFilterBar"));
  }

  applyTheme(currentTheme);
  applyLanguage(currentLang);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "light" ? "dark" : "light");
    });
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "vi" ? "en" : "vi");
    });
  }

  /* ------------------------------------------------------------------------
     8. Mobile Drawer
     ------------------------------------------------------------------------ */
  function closeMobileMenu() {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.hidden = true;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobileMenu));
  }

  /* ------------------------------------------------------------------------
     9. Interactive Lanyard Flip + Pointer Sway
     ------------------------------------------------------------------------ */
  const heroStage = document.getElementById("heroStage");
  const lanyardBadge = document.getElementById("lanyardBadge");
  if (lanyardBadge) {
    const front = lanyardBadge.querySelector(".lanyard-front");
    const back = lanyardBadge.querySelector(".lanyard-back");
    lanyardBadge.addEventListener("click", () => {
      const flipped = lanyardBadge.getAttribute("aria-pressed") === "true";
      lanyardBadge.setAttribute("aria-pressed", String(!flipped));
      if (front && back) {
        front.hidden = !flipped;
        back.hidden = flipped;
      }
    });
  }

  if (heroStage && lanyardBadge && !prefersReduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    heroStage.addEventListener("mousemove", (e) => {
      const rect = heroStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      lanyardBadge.style.animation = "none";
      lanyardBadge.style.transform = `rotate(${(-nx * 5.2).toFixed(2)}deg) translateY(-2px)`;
    });
    heroStage.addEventListener("mouseleave", () => {
      lanyardBadge.style.transform = "";
      lanyardBadge.style.animation = "";
    });
  }

  /* ------------------------------------------------------------------------
     10. Skills & Certificates Interactive Filters
     ------------------------------------------------------------------------ */
  const skillsFilterBar = document.getElementById("skillsFilterBar");
  if (skillsFilterBar) {
    positionIndicator(skillsFilterBar);
    skillsFilterBar.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        skillsFilterBar.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        positionIndicator(skillsFilterBar);

        const filter = tab.getAttribute("data-skill-filter");
        document.querySelectorAll("[data-skill-group]").forEach((lane) => {
          const group = lane.getAttribute("data-skill-group");
          if (filter === "all") {
            lane.classList.remove("is-dimmed", "is-focused");
          } else {
            const match = group === filter;
            lane.classList.toggle("is-dimmed", !match);
            lane.classList.toggle("is-focused", match);
          }
        });
      });
    });
  }

  const certFilterBar = document.getElementById("certFilterBar");
  if (certFilterBar) {
    positionIndicator(certFilterBar);
    certFilterBar.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        certFilterBar.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        positionIndicator(certFilterBar);

        const filter = tab.getAttribute("data-cert-filter");
        document.querySelectorAll(".cert-row").forEach((row) => {
          const type = row.getAttribute("data-cert-type");
          row.hidden = filter !== "all" && type !== filter;
        });
      });
    });
  }

  window.addEventListener("resize", () => {
    positionIndicator(skillsFilterBar);
    positionIndicator(certFilterBar);
  });

  /* ------------------------------------------------------------------------
     11. Laptop Stage Controls + Card Dock + Impact Bar Sync
     ------------------------------------------------------------------------ */
  const prevBtn = document.getElementById("stagePrev");
  const nextBtn = document.getElementById("stageNext");
  const laptopShowcase = document.getElementById("laptopShowcase");

  if (prevBtn) prevBtn.addEventListener("click", () => renderStage(activeProjectIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderStage(activeProjectIndex + 1));

  document.querySelectorAll("[data-select-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = PROJECT_ORDER.indexOf(btn.getAttribute("data-select-project"));
      if (idx !== -1) {
        renderStage(idx);
        if (laptopShowcase && window.innerWidth < 1024) {
          laptopShowcase.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
        }
      }
    });
  });

  document.querySelectorAll("[data-jump-project]").forEach((bar) => {
    bar.addEventListener("click", () => {
      const idx = PROJECT_ORDER.indexOf(bar.getAttribute("data-jump-project"));
      if (idx !== -1) {
        renderStage(idx);
        if (laptopShowcase) {
          laptopShowcase.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "nearest" });
        }
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileMenu();
      closeLightbox();
    }
    if (laptopShowcase && (!lightbox || lightbox.hidden)) {
      const rect = laptopShowcase.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        renderStage(activeProjectIndex + (e.key === "ArrowRight" ? 1 : -1));
      }
    }
  });

  /* ------------------------------------------------------------------------
     12. Scroll-Driven Moments
     ------------------------------------------------------------------------ */
  function updateScrollMoments() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / maxScroll))})`;
    }

    if (whEl && whWords.length) {
      if (prefersReduced) {
        whWords.forEach((w) => w.classList.add("is-lit"));
      } else {
        const rect = whEl.getBoundingClientRect();
        const progress = Math.min(
          1,
          Math.max(0.28, (window.innerHeight * 0.9 - rect.top) / (window.innerHeight * 0.5))
        );
        const litCount = Math.round(progress * whWords.length);
        whWords.forEach((w, i) => w.classList.toggle("is-lit", i < litCount));
      }
    }

    if (timelineWrap && timelineRailFill) {
      const rect = timelineWrap.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0.2, (window.innerHeight * 0.72 - rect.top) / Math.max(1, rect.height))
      );
      timelineRailFill.style.transform = `scaleY(${prefersReduced ? 1 : progress})`;
    }
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollMoments();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollMoments();

  /* ------------------------------------------------------------------------
     13. Copy Contact Buttons + Toast + Active Nav
     ------------------------------------------------------------------------ */
  function showCopyToast(value) {
    if (!copyToast) return;
    copyToast.textContent = `${TRANSLATIONS[currentLang].copy_toast_msg}: ${value}`;
    copyToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      copyToast.hidden = true;
    }, 2200);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = TRANSLATIONS[currentLang].btn_copied;
        showCopyToast(text);
        setTimeout(() => {
          btn.textContent = TRANSLATIONS[currentLang].btn_copy;
        }, 1800);
      } catch {
        btn.textContent = text;
      }
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-desktop .nav-link");
  const railDots = document.querySelectorAll("#sectionRail .rail-dot");
  if ("IntersectionObserver" in window && sections.length && (navLinks.length || railDots.length)) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            const mappedId = id === "certificates" ? "education" : id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-current", link.getAttribute("href") === `#${mappedId}`);
            });
            railDots.forEach((dot) => {
              dot.classList.toggle("is-active", dot.getAttribute("data-rail-target") === id);
            });
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     14. Scroll-Triggered Reveal, GPA Ring Animation & Cursor Card Spotlight
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll("[data-reveal]");
  const gpaRingArc = document.getElementById("gpaRingArc");

  function revealVisibleElements() {
    const triggerBottom = window.innerHeight * 0.96;
    revealEls.forEach((el) => {
      if (!el.classList.contains("is-revealed") && el.getBoundingClientRect().top <= triggerBottom) {
        el.classList.add("is-revealed");
      }
    });
  }

  if (!prefersReduced && "IntersectionObserver" in window && revealEls.length) {
    document.documentElement.classList.add("has-reveal-js");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "80px 0px -10px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
    window.addEventListener("scroll", revealVisibleElements, { passive: true });
    revealVisibleElements();
  } else {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  }

  if (gpaRingArc) {
    if (!prefersReduced && "IntersectionObserver" in window) {
      const ringObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gpaRingArc.classList.add("is-drawn");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      ringObserver.observe(gpaRingArc);
    } else {
      gpaRingArc.classList.add("is-drawn");
    }
  }

  if (!prefersReduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".interactive-glow").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
      });
    });
  }
})();
