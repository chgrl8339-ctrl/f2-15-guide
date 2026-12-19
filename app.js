// F-2-15 Interactive Guide & Self-Check (MN / VI / EN / RU / KO / MY / BN)
// Based on official Korean Immigration guide: 자녀가 성년이 된 자녀양육자(F-6-2)의 거주(F-2-15)

const DATA = {
  mn: {
    langName: "Монгол",
    flag: "🇲🇳",
    badge: "📘 Солонгос улсын хууль дүрэм",
    title: "F-2-15 Визний гарын авлага",
    subtitle: "Хүүхэд нь насанд хүрсэн (F-6-2) эцэг/эх оршин суух виз рүү солих",
    tabs: [
      { id: "overview", label: "📋 Ерөнхий мэдээлэл" },
      { id: "check", label: "✅ Тэнцэх эсэх шалгах" },
      { id: "docs", label: "📄 Бүрдүүлэх бичиг" }
    ],
    heroCards: [
      { icon: "👤", label: "Хэн хамрагдах вэ?", value: "Солонгосын иргэнтэй гэрлэлтээ цуцлуулсны дараа шүүхийн шийдвэрээр дундаасаа төрсөн хүүхдийн асран хамгаалагч болсон бөгөөд хүүхдээ Солонгост өөрөө өсгөн хүмүүжүүлж буй F-6-2 визтэй гадаадын иргэн (эцэг эсвэл эх)." },
      { icon: "📅", label: "Хэзээ өргөдөл гаргах вэ?", value: "Хүүхэд иргэний хуулиар насанд хүрэхээс (19 нас) 4 сарын өмнөөс эхлэн F-6-2 визний хугацаа дуустал" },
      { icon: "💳", label: "Төлбөр (Хураамж)", value: "Нийт 135,000 вон (Виз солих 100,000₩ + Үнэмлэх 35,000₩)" },
      { icon: "🏢", label: "Хаана өргөдөл гаргах вэ?", value: "HiKorea (hikorea.go.kr)-аар урьдчилан цаг аваад харьяа Цагаачлалын албанд биечлэн өргөдөл гаргана" }
    ],
    reqSectionTitle: "📌 Заавал хангах 6 үндсэн шаардлага",
    requirements: [
      { code: "1", title: "Одоогийн виз: F-6-2", desc: "Өргөдөл гаргах өдөр F-6-2 (Хүүхэд асран хамгаалах) визээр хууль ёсоор оршин сууж байх ёстой." },
      { code: "2", title: "Солонгост 5+ жил тасралтгүй оршин суусан", desc: "F-6-1, F-6-2, F-6-3 визээр нийт 5 жилээс дээш тасралтгүй Солонгост амьдарсан байх." },
      { code: "3", title: "Гадаадад байсан хугацаа ≤ Дотоодод байсан хугацаа", desc: "Сүүлийн 5 жилийн дотор эцэг/эх болон хүүхэд хоёулаа гадаадад байсан хугацаа нь Солонгост байсан хугацаанаас хэтрэхгүй байх." },
      { code: "4", title: "Хүүхэдтэйгээ хамт амьдарч бодитоор өсгөх", desc: "Хүүхэдтэйгээ нэг хаяг дээр хамт амьдарч, бодитоор асран хүмүүжүүлж байгаа байх." },
      { code: "5", title: "Насанд хүрэх 4 сарын өмнөөс виз дуустал", desc: "Хүүхэд насанд хүрэхээс 4 сарын өмнөөс F-6-2 визний хугацаа дуусахаас өмнө амжиж өргөдөл өгнө." },
      { code: "6", title: "Орлого + Солонгос хэлний шаардлага", desc: "Зөрчилгүй байх + Өмнөх 1 жилийн орлого дундаж орлогын 40%-иас дээш (хүнд өвчин/хөгжлийн бэрхшээлтэй бол чөлөөлөгдөнө) + KIIP 4-р шат (эсвэл урьдчилсан шалгалт 81+ оноо)." }
    ],
    incomeBoxTitle: "💡 Амьжиргааны чадвар (Орлого) хэрхэн тооцох вэ?",
    incomePoints: [
      "Өрхийн гишүүний тоо = Өргөдөл гаргагч + Хүүхдийн тоо.",
      "Сүүлийн 1 жил (5 сар/7 сараас хойш бол өмнөх жил, түүнээс өмнө бол уржнан жил).",
      "Цалин + Бизнес + Түрээс + Хүү/ногдол ашиг + Тэтгэврийн орлого бүгд орно.",
      "6 сараас дээш хадгалсан 1 сая₩-оос дээш хөрөнгийн (өр хасаад) 5%-ийг орлогод тооцно.",
      "Өргөдөл гаргагч эсвэл хүүхэд нь хүнд өвчин (산정특례) / хүнд хөгжлийн бэрхшээлтэй бол орлогын шаардлагаас чөлөөлөгдөнө."
    ],
    checkTitle: "✅ Надад F-2-15 виз гарах боломжтой юу?",
    checkIntro: "Доорх 6 асуултад Тийм / Үгүй гэж хариулаад шууд шалгаарай.",
    questions: [
      { id: "q1", text: "1. Та одоо F-6-2 (хүүхэд асрах) визтэй хууль ёсоор амьдарч байна уу?" },
      { id: "q2", text: "2. F-6-1, F-6-2, F-6-3 визээр Солонгост нийт 5 жилээс дээш тасралтгүй амьдарсан уу?" },
      { id: "q3", text: "3. Сүүлийн 5 жилд та болон таны хүүхэд гадаадад байсан хугацаа нь Солонгост байсан хугацаанаас бага уу?" },
      { id: "q4", text: "4. Одоо хүүхэдтэйгээ хамт амьдарч, хүүхдээ бодитоор өсгөж байна уу?" },
      { id: "q5", text: "5. Хүүхэд 19 нас хүрэхээс 4 сарын өмнөөс хойш бөгөөд таны F-6-2 визний хугацаа хараахан дуусаагүй байна уу?" },
      { id: "q6", text: "6. Жилийн орлого тань дундаж орлогын 40%-иас дээш (эсвэл хүнд өвчин/хөгжлийн бэрхшээлтэй) бөгөөд KIIP 4-р шат (эсвэл 81+ оноо) биелүүлсэн үү?" }
    ],
    yesLabel: "Тийм",
    noLabel: "Үгүй",
    resultPassTitle: "🎉 Та үндсэн 6 шаардлагыг хангаж байна!",
    resultPassDesc: "Одоо 'Бүрдүүлэх бичиг' цэс рүү орж бичиг баримтаа бэлдээд HiKorea-аар цаг авч өргөдлөө өгөх боломжтой.",
    resultFailTitle: "⚠️ Анхаарах / Дутуу шаардлага байна",
    resultFailDesc: "Дутуу байгаа нөхцөлийг (жишээ нь орлого, хөрөнгө 5%, KIIP оноо эсвэл визний хугацаа) нарийн шалгаж шийдэх боломжтой эсэхийг зөвлөгөө авч тодруулаарай.",
    resultProgress: "Хариулсан:",
    docsTitle: "📄 Цагаачлалын албанд өгөх бичиг баримт",
    docsIntro: "Бэлдсэн бичиг баримтаа дарж тэмдэглээрэй. Дээр нь дарвал тайлбар нээгдэнэ.",
    documents: [
      { id: "d1", title: "① Паспорт, Гадаад иргэний үнэмлэх, Нэгдсэн өргөдөл (Маягт №34)", tip: "Маягт №34-ийг солонгос эсвэл англиар бөглөнө." },
      { id: "d2", title: "② Хураамж 135,000₩ + Цээж зураг 1 ширхэг (3.5×4.5 см)", tip: "Виз солих 100,000₩ + Үнэмлэх 35,000₩. Зураг сүүлийн 6 сард авахуулсан байна." },
      { id: "d3", title: "③ Оршин суугаа хаяг батлах бичиг", tip: "Өөрийн нэр дээр бол түрээсийн гэрээ / үл хөдлөх гэрчилгээ. Бусдын нэр дээр бол 'Оршин суух байр олгосон баталгаа' + байр олгогчийн үнэмлэхний хуулбар + байрны гэрээ/гэрчилгээ." },
      { id: "d4", title: "④ Гадаад иргэний ажил мэргэжлийн мэдүүлэг", tip: "Одоогийн ажил мэргэжлийн ангиллыг тэмдэглэж өгнө." },
      { id: "d5", title: "⑤ Хүүхдийн оршин суугаа бүртгэл + Өсгөсөн зардлын баримт", tip: "Хүүхдийн нэр дээрх 주민등록표. Шаардлагатай бол картын зарлага, хүүхэдтэйгээ бичсэн чат, эргэн тойрны хүмүүсийн тодорхойлолт нэмж өгнө." },
      { id: "d6", title: "⑥ Орлогын тодорхойлолт (소득금액증명)", tip: "Хэрэв татварын баримтаар хүрэхгүй бол цалингийн хуулга, орлого зарлагын баримт нэмнэ. Хүнд өвчин/хөгжлийн бэрхшээлтэй бол холбогдох эмнэлгийн баримт өгнө." },
      { id: "d7", title: "⑦ Нийгмийн нэгдсэн хөтөлбөр (KIIP 4-р шат+) баримт", tip: "KLCT тэнцсэн гэрчилгээ, урьдчилсан шалгалт 81+ онооны хуудас, эсвэл KINAT / KIPRAT тэнцсэн гэрчилгээ аль нэг нь." }
    ],
    footerTitle: "다온행정사 · Виз ба Хуулийн Зөвлөгөө",
    footerDesc: "Бичиг баримт бүрдүүлэх, HiKorea цаг авах, орлого тооцоход тусламж хэрэгтэй бол холбогдоорой.",
    callKr: "📞 Солонгос: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 Монгол: 7212-0021 / 7255-1345",
    fbBtn: "📘 Солонгос улсын хууль дүрэм хуудас руу орох"
  },
  vi: {
    langName: "Tiếng Việt", flag: "🇻🇳",
    badge: "📘 DAON Visa",
    title: "Hướng dẫn chuyển visa F-2-15",
    subtitle: "Dành cho người nuôi con (F-6-2) khi con đã đủ tuổi trưởng thành",
    tabs: [
      { id: "overview", label: "📋 Tổng quan" },
      { id: "check", label: "✅ Tự kiểm tra" },
      { id: "docs", label: "📄 Hồ sơ cần nộp" }
    ],
    heroCards: [
      { icon: "👤", label: "Đối tượng áp dụng", value: "Cha hoặc mẹ người nước ngoài giữ visa F-6-2, sau khi ly hôn với công dân Hàn Quốc đã được tòa án giao quyền nuôi con chung và đang trực tiếp nuôi dưỡng con tại Hàn Quốc." },
      { icon: "📅", label: "Thời điểm nộp hồ sơ", value: "Từ 4 tháng trước khi con đủ tuổi trưởng thành (19 tuổi theo luật dân sự) cho đến trước ngày hết hạn visa F-6-2" },
      { icon: "💳", label: "Lệ phí", value: "Tổng 135,000 KRW (Phí đổi tư cách 100,000₩ + Phí thẻ mới 35,000₩)" },
      { icon: "🏢", label: "Nơi nộp hồ sơ", value: "Đặt lịch hẹn trước trên HiKorea (hikorea.go.kr) và nộp trực tiếp tại Cục Xuất nhập cảnh quản lý nơi cư trú" }
    ],
    reqSectionTitle: "📌 6 điều kiện bắt buộc cần đáp ứng",
    requirements: [
      { code: "1", title: "Đang giữ visa F-6-2 hợp pháp", desc: "Tại ngày nộp đơn, bạn phải đang cư trú hợp pháp với tư cách nuôi con (F-6-2)." },
      { code: "2", title: "Cư trú liên tục từ 5 năm trở lên", desc: "Tổng thời gian cư trú liên tục tại Hàn Quốc bằng visa F-6-1, F-6-2, F-6-3 đạt từ 5 năm trở lên." },
      { code: "3", title: "Thời gian ở nước ngoài ≤ ở Hàn Quốc", desc: "Trong vòng 5 năm gần nhất, tổng thời gian ở nước ngoài của cả bạn và con đều không vượt quá thời gian ở Hàn Quốc." },
      { code: "4", title: "Sống cùng và trực tiếp nuôi con", desc: "Đang cư trú cùng địa chỉ và trực tiếp chăm sóc, nuôi dưỡng con." },
      { code: "5", title: "Nộp đúng thời hạn quy định", desc: "Trong khoảng từ 4 tháng trước khi con tròn 19 tuổi đến ngày hết hạn thẻ F-6-2." },
      { code: "6", title: "Thu nhập + Chương trình Hội nhập Xã hội (KIIP)", desc: "Hạnh kiểm tốt + Thu nhập năm gần nhất ≥ 40% thu nhập trung vị (miễn nếu bản thân hoặc con bị bệnh nặng/khuyết tật nặng) + Hoàn thành KIIP bậc 4 trở lên (hoặc thi xếp lớp ≥ 81 điểm)." }
    ],
    incomeBoxTitle: "💡 Cách tính điều kiện thu nhập (40% thu nhập trung vị)",
    incomePoints: [
      "Số thành viên hộ = Người nộp đơn + Số con.",
      "Thu nhập tính trong 1 năm qua (sau tháng 5/7 tính năm trước; trước đó tính năm trước nữa).",
      "Bao gồm: Lương + Kinh doanh + Cho thuê nhà + Lãi/cổ tức + Lương hưu.",
      "Tài sản (tiền gửi, bảo hiểm, chứng khoán, BĐS...) giữ trên 6 tháng (≥1 triệu ₩, trừ nợ) được tính 5% vào thu nhập.",
      "Được miễn chứng minh thu nhập nếu bạn hoặc con thuộc diện bệnh nặng (산정특례) hoặc khuyết tật nặng."
    ],
    checkTitle: "✅ Bạn có đủ điều kiện đổi sang F-2-15 không?",
    checkIntro: "Chọn Có hoặc Không cho 6 câu hỏi dưới đây để kiểm tra nhanh.",
    questions: [
      { id: "q1", text: "1. Hiện tại bạn có đang cư trú hợp pháp tại Hàn Quốc với visa F-6-2 không?" },
      { id: "q2", text: "2. Bạn đã ở Hàn Quốc liên tục từ 5 năm trở lên với visa F-6-1, F-6-2 hoặc F-6-3 chưa?" },
      { id: "q3", text: "3. Trong 5 năm qua, thời gian ở nước ngoài của cả bạn và con đều ít hơn thời gian ở Hàn Quốc?" },
      { id: "q4", text: "4. Hiện bạn có đang ở cùng địa chỉ và trực tiếp nuôi dưỡng con không?" },
      { id: "q5", text: "5. Bạn đang trong thời gian từ 4 tháng trước khi con đủ 19 tuổi và visa F-6-2 vẫn còn hạn?" },
      { id: "q6", text: "6. Thu nhập đạt ≥ 40% mức trung vị (hoặc thuộc diện miễn bệnh nặng/khuyết tật) và đã đạt KIIP bậc 4 (hoặc 81+ điểm)?" }
    ],
    yesLabel: "Có",
    noLabel: "Không",
    resultPassTitle: "🎉 Bạn đáp ứng đủ 6 điều kiện cơ bản!",
    resultPassDesc: "Hãy chuyển sang tab 'Hồ sơ cần nộp' để chuẩn bị đầy đủ giấy tờ và đặt lịch HiKorea.",
    resultFailTitle: "⚠️ Có điều kiện chưa đạt hoặc cần kiểm tra thêm",
    resultFailDesc: "Bạn nên liên hệ tư vấn để kiểm tra cách bổ sung (như tính 5% tài sản, thời hạn visa hoặc điểm KIIP).",
    resultProgress: "Đã trả lời:",
    docsTitle: "📄 Danh sách hồ sơ cần chuẩn bị",
    docsIntro: "Chạm vào từng mục để đánh dấu đã chuẩn bị và xem hướng dẫn chi tiết.",
    documents: [
      { id: "d1", title: "① Hộ chiếu, Thẻ người nước ngoài (ARC), Đơn tổng hợp (Mẫu 34)", tip: "Điền Mẫu 34 bằng tiếng Hàn hoặc tiếng Anh." },
      { id: "d2", title: "② Lệ phí 135,000 KRW + 1 ảnh thẻ (3.5×4.5 cm)", tip: "100,000₩ phí đổi visa + 35,000₩ phí cấp thẻ mới. Ảnh chụp trong vòng 6 tháng." },
      { id: "d3", title: "③ Giấy tờ chứng minh nơi cư trú", tip: "Nếu đứng tên mình: Hợp đồng thuê nhà / Giấy sở hữu nhà. Nếu ở nhờ/đứng tên người khác: Giấy xác nhận cung cấp chỗ ở + Bản sao CMND/ID chủ nhà + Hợp đồng nhà." },
      { id: "d4", title: "④ Tờ khai nghề nghiệp người nước ngoài", tip: "Ghi rõ nghề nghiệp hiện tại và tích vào nhóm ngành tương ứng." },
      { id: "d5", title: "⑤ Sổ hộ khẩu của con (주민등록표) + Chứng minh chi phí nuôi con", tip: "Khi cần, Cục có thể yêu cầu sao kê thẻ, tin nhắn trao đổi với con, hoặc giấy xác nhận của người xung quanh." },
      { id: "d6", title: "⑥ Giấy chứng nhận thu nhập (소득금액증명)", tip: "Nếu chưa đủ, bổ sung bảng lương, chứng từ doanh thu. Nếu thuộc diện miễn, nộp giấy bệnh nặng/khuyết tật." },
      { id: "d7", title: "⑦ Chứng nhận KIIP (Bậc 4 trở lên)", tip: "Nộp 1 trong các giấy: Bằng KLCT, Bảng điểm thi xếp lớp ≥ 81 điểm, hoặc chứng nhận KINAT / KIPRAT." }
    ],
    footerTitle: "다온행정사 · Tư vấn Visa & Hành chính DAON",
    footerDesc: "Cần hỗ trợ chuẩn bị hồ sơ, tính thu nhập hoặc đặt lịch HiKorea, hãy liên hệ ngay.",
    callKr: "📞 Hàn Quốc: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 Tổng đài khác: 7212-0021 / 7255-1345",
    fbBtn: "📘 Trang Facebook Солонгос улсын хууль дүрэм"
  },
  en: {
    langName: "English", flag: "🇺🇸",
    badge: "📘 DAON Visa",
    title: "F-2-7 / F-2-15 Visa Change Guide",
    subtitle: "For F-6-2 Child-Rearing Parents Whose Korean Child Has Reached Adulthood",
    tabs: [
      { id: "overview", label: "📋 Overview" },
      { id: "check", label: "✅ Self-Check" },
      { id: "docs", label: "📄 Document Checklist" }
    ],
    heroCards: [
      { icon: "👤", label: "Who Can Apply", value: "A foreign parent (mother or father) on an F-6-2 visa who became the legal custodian of a child born from marriage with a Korean citizen by court decision after divorce and is personally raising the child in Korea." },
      { icon: "📅", label: "Application Window", value: "From 4 months before the child turns 19 (legal adult under Korean Civil Act) until your F-6-2 expiration date" },
      { icon: "💳", label: "Application Fee", value: "135,000 KRW total (100,000 KRW status change + 35,000 KRW new ARC)" },
      { icon: "🏢", label: "Where to Apply", value: "Book an appointment in advance on HiKorea (hikorea.go.kr) and apply in person at your local Immigration Office" }
    ],
    reqSectionTitle: "📌 6 Core Eligibility Requirements",
    requirements: [
      { code: "1", title: "Valid F-6-2 Status", desc: "You must be legally staying in Korea on F-6-2 (Child Rearing) on the date of application." },
      { code: "2", title: "5+ Years Continuous Stay", desc: "5 or more continuous years in Korea holding F-6-1, F-6-2, or F-6-3." },
      { code: "3", title: "Overseas Stay ≤ Domestic Stay", desc: "Within the past 5 years, neither you nor your child spent more total time abroad than inside Korea." },
      { code: "4", title: "Living With & Raising Child", desc: "Currently living together with your child and actually raising them." },
      { code: "5", title: "Apply Within the Window", desc: "Apply between 4 months before the child turns 19 and before your F-6-2 expires." },
      { code: "6", title: "Income & KIIP Requirement", desc: "Good conduct + Past 1-year pre-tax income ≥ 40% of median income (exempt for severe illness/disability) + KIIP Level 4+ (or 81+ on pre-evaluation)." }
    ],
    incomeBoxTitle: "💡 How Is Income (40% Median Income) Calculated?",
    incomePoints: [
      "Household size = Applicant + Child(ren).",
      "Past 1-year income (after May/July: previous year; before that: 2 years prior).",
      "Includes: Salary + Business + Rental + Interest/Dividend + Pension income.",
      "5% of net assets (savings, insurance, stocks, real estate ≥1M KRW held 6+ months minus debt) counts as income.",
      "Exempt from income proof if applicant or child has a severe illness (산정특례) or severe disability."
    ],
    checkTitle: "✅ Do You Qualify for F-2-15?",
    checkIntro: "Tap Yes or No for the 6 questions below to check your eligibility instantly.",
    questions: [
      { id: "q1", text: "1. Are you currently legally staying in Korea on an F-6-2 visa?" },
      { id: "q2", text: "2. Have you stayed continuously in Korea for 5+ years on F-6-1, F-6-2, or F-6-3?" },
      { id: "q3", text: "3. Over the past 5 years, has your AND your child's time abroad been less than your time inside Korea?" },
      { id: "q4", text: "4. Are you currently living together with and raising your child?" },
      { id: "q5", text: "5. Are you within 4 months before your child turns 19 and before your F-6-2 expires?" },
      { id: "q6", text: "6. Does your income meet 40% median income (or severe illness/disability exemption) AND do you have KIIP Level 4+ (or 81+ pre-test)?" }
    ],
    yesLabel: "Yes",
    noLabel: "No",
    resultPassTitle: "🎉 You Meet All 6 Core Requirements!",
    resultPassDesc: "Go to the 'Document Checklist' tab to prepare your paperwork and book your HiKorea visit.",
    resultFailTitle: "⚠️ One or More Requirements Need Attention",
    resultFailDesc: "Please consult an immigration specialist to check alternatives (such as 5% asset conversion, timing, or KIIP).",
    resultProgress: "Answered:",
    docsTitle: "📄 Required Documents Checklist",
    docsIntro: "Tap each item to mark it ready and expand helpful tips.",
    documents: [
      { id: "d1", title: "① Passport, ARC, Unified Application Form (Form 34)", tip: "Complete Form 34 in Korean or English." },
      { id: "d2", title: "② Fee (135,000 KRW) + 1 Standard Photo (3.5×4.5 cm)", tip: "100,000 KRW change fee + 35,000 KRW ARC fee. Photo taken within 6 months." },
      { id: "d3", title: "③ Proof of Residence", tip: "In your name: lease contract or property registry. In someone else's name: Confirmation of Residence/Accommodation + provider's ID copy + lease/registry." },
      { id: "d4", title: "④ Foreigner Occupation Report Form", tip: "Write your current occupation and check the matching category." },
      { id: "d5", title: "⑤ Child's Resident Register (주민등록표) + Parenting Expense Proof", tip: "If requested, card statements, chat history with child, or neighbor confirmation may be needed." },
      { id: "d6", title: "⑥ Certificate of Income (소득금액증명)", tip: "If insufficient alone, add pay slips or business records. Submit medical/disability docs if exempt." },
      { id: "d7", title: "⑦ KIIP Level 4+ Proof", tip: "Submit one of: KLCT pass certificate, Pre-test score sheet (81+), or KINAT / KIPRAT certificate." }
    ],
    footerTitle: "DAON Visa & Immigration · 다온행정사",
    footerDesc: "Need help preparing documents, checking income, or booking HiKorea? Contact us anytime.",
    callKr: "📞 Korea: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 Mongolia Line: 7212-0021 / 7255-1345",
    fbBtn: "📘 Visit Facebook Page"
  },
  ru: {
    langName: "Русский", flag: "🇷🇺",
    badge: "📘 DAON Visa",
    title: "Гид по визе F-2-15",
    subtitle: "Для родителей с визой F-6-2, чей ребенок достиг совершеннолетия",
    tabs: [
      { id: "overview", label: "📋 Обзор" },
      { id: "check", label: "✅ Проверка" },
      { id: "docs", label: "📄 Документы" }
    ],
    heroCards: [
      { icon: "👤", label: "Кто может подать", value: "Иностранный гражданин (отец или мать) с визой F-6-2, который после развода с гражданином Кореи по решению суда получил опеку над совместным ребенком и самостоятельно воспитывает его в Корее." },
      { icon: "📅", label: "Срок подачи", value: "За 4 месяца до совершеннолетия ребенка (19 лет) и до окончания срока визы F-6-2" },
      { icon: "💳", label: "Госпошлина", value: "135,000 вон (100,000₩ смена статуса + 35,000₩ новая ID-карта)" },
      { icon: "🏢", label: "Куда подавать", value: "Предварительная запись на HiKorea (hikorea.go.kr) и личная подача в Иммиграционный офис по месту жительства" }
    ],
    reqSectionTitle: "📌 6 обязательных требований",
    requirements: [
      { code: "1", title: "Действующая виза F-6-2", desc: "На день подачи заявления необходимо законно находиться в Корее по визе F-6-2." },
      { code: "2", title: "5+ лет непрерывного проживания", desc: "Непрерывное проживание в Корее от 5 лет по визам F-6-1, F-6-2, F-6-3." },
      { code: "3", title: "За границей ≤ В Корее", desc: "За последние 5 лет срок пребывания за границей как у родителя, так и у ребенка не должен превышать срок в Корее." },
      { code: "4", title: "Совместное проживание и воспитание", desc: "Фактическое совместное проживание и воспитание ребенка по одному адресу." },
      { code: "5", title: "Соблюдение окна подачи", desc: "С 4 месяцев до 19-летия ребенка и до истечения визы F-6-2." },
      { code: "6", title: "Доход + Программа KIIP", desc: "Доход за год ≥ 40% медианного дохода (освобождение при тяжелой болезни/инвалидности) + KIIP 4 ур. (или 81+ баллов на тесте)." }
    ],
    incomeBoxTitle: "💡 Как рассчитывается доход (40% медианного дохода)?",
    incomePoints: [
      "Состав семьи = Заявитель + Дети.",
      "Учитывается доход за последний год (зарплата, бизнес, аренда, проценты, пенсия).",
      "5% от чистых активов (вклады, страховка, недвижимость ≥1 млн₩, хранящиеся 6+ мес., за вычетом долгов) засчитываются в доход.",
      "Освобождение от подтверждения дохода при тяжелом заболевании (산정특례) или тяжелой инвалидности."
    ],
    checkTitle: "✅ Подходите ли вы для визы F-2-15?",
    checkIntro: "Ответьте Да или Нет на 6 вопросов ниже.",
    questions: [
      { id: "q1", text: "1. Вы сейчас законно находитесь в Корее по визе F-6-2?" },
      { id: "q2", text: "2. Вы прожили в Корее непрерывно 5+ лет по визам F-6-1, F-6-2 или F-6-3?" },
      { id: "q3", text: "3. За последние 5 лет вы и ваш ребенок находились за границей меньше, чем в Корее?" },
      { id: "q4", text: "4. Вы проживаете вместе с ребенком и фактически воспитываете его?" },
      { id: "q5", text: "5. До 19-летия ребенка осталось ≤ 4 мес. (или уже наступило) и виза F-6-2 еще действует?" },
      { id: "q6", text: "6. Доход ≥ 40% медианного (или есть освобождение по болезни/инвалидности) и есть KIIP 4 ур. (или 81+ баллов)?" }
    ],
    yesLabel: "Да",
    noLabel: "Нет",
    resultPassTitle: "🎉 Вы соответствуете всем 6 базовым требованиям!",
    resultPassDesc: "Перейдите во вкладку «Документы» и запишитесь на HiKorea.",
    resultFailTitle: "⚠️ Есть невыполненные условия",
    resultFailDesc: "Обратитесь за консультацией для проверки альтернатив (учет 5% активов, сроки, KIIP).",
    resultProgress: "Отвечено:",
    docsTitle: "📄 Список необходимых документов",
    docsIntro: "Нажмите для отметки. ▼ — подробности.",
    documents: [
      { id: "d1", title: "① Паспорт, ID-карта (ARC), Единая анкета (Форма 34)", tip: "Заполняется на корейском или английском." },
      { id: "d2", title: "② Пошлина 135,000₩ + 1 фото (3.5×4.5 см)", tip: "100,000₩ смена + 35,000₩ карта. Фото не старше 6 месяцев." },
      { id: "d3", title: "③ Подтверждение места жительства", tip: "Договор аренды на ваше имя или подтверждение проживания + ID владельца + договор." },
      { id: "d4", title: "④ Декларация о профессии иностранца", tip: "Укажите текущую профессию." },
      { id: "d5", title: "⑤ Регистрация ребенка (주민등록표) + Доказательства воспитания", tip: "При запросе: выписки по карте, переписка с ребенком, подтверждения знакомых." },
      { id: "d6", title: "⑥ Справка о доходах (소득금액증명)", tip: "Если не хватает — справки о зарплате. При освобождении — медицинские документы." },
      { id: "d7", title: "⑦ Сертификат KIIP (4 уровень и выше)", tip: "KLCT, результат предварительного теста (81+ баллов) или KINAT / KIPRAT." }
    ],
    footerTitle: "다온행정사 · DAON Visa & Immigration",
    footerDesc: "Нужна помощь с документами, расчетом дохода или записью на HiKorea?",
    callKr: "📞 Корея: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 Монголия: 7212-0021 / 7255-1345",
    fbBtn: "📘 Страница Facebook"
  },
  ko: {
    langName: "한국어", flag: "🇰🇷",
    badge: "📘 다온행정사",
    title: "F-2-15 비자 변경 안내",
    subtitle: "자녀가 성년이 된 자녀양육자(F-6-2)의 거주(F-2-15) 자격변경",
    tabs: [
      { id: "overview", label: "📋 핵심 요약" },
      { id: "check", label: "✅ 자가진단" },
      { id: "docs", label: "📄 제출서류" }
    ],
    heroCards: [
      { icon: "👤", label: "신청 대상", value: "한국인 배우자와 이혼 후 법원 판결 등으로 혼인 중 출생한 자녀의 양육권자로 지정되어 한국에서 직접 자녀를 양육하고 있는 F-6-2 비자 외국인(부 또는 모)." },
      { icon: "📅", label: "신청 시기", value: "자녀가 「민법」상 성년(만 19세)이 되기 4개월 전부터 F-6-2 체류기간 만료일까지" },
      { icon: "💳", label: "수수료", value: "총 135,000원 (자격변경 100,000원 + 등록증 35,000원)" },
      { icon: "🏢", label: "신청 방법", value: "하이코리아(hikorea.go.kr) 사전 방문예약 후 관할 출입국·외국인관서 방문 신청" }
    ],
    reqSectionTitle: "📌 필수 심사요건 6가지",
    requirements: [
      { code: "1", title: "현재 F-6-2 합법 체류", desc: "신청일 현재 자녀양육(F-6-2) 자격으로 적법하게 체류 중이어야 합니다." },
      { code: "2", title: "5년 이상 계속 국내 체류", desc: "국민의 배우자(F-6-1), 자녀양육(F-6-2), 혼인단절(F-6-3) 자격으로 5년 이상 계속 체류." },
      { code: "3", title: "해외 체류기간 ≤ 국내 체류기간", desc: "신청인과 자녀 모두 최근 5년 이내 해외 체류기간이 국내 체류기간을 초과하지 않아야 합니다." },
      { code: "4", title: "자녀와 동거 및 실제 양육", desc: "자녀와 같은 주소에서 동거하며 실제로 자녀를 양육하고 있어야 합니다." },
      { code: "5", title: "신청 시기 준수", desc: "자녀 성년 4개월 전 ~ F-6-2 체류만료일 이내 신청." },
      { code: "6", title: "소득 + 기본소양 요건", desc: "품행단정 + 기준 중위소득 40% 이상(중증질환·중증장애 시 면제) + 사회통합프로그램 4단계 이상(또는 사전평가 81점+)." }
    ],
    incomeBoxTitle: "💡 생계유지능력(기준 중위소득 40%) 계산 기준",
    incomePoints: [
      "가구 수 = 신청인 + 자녀의 수.",
      "과거 1년간 세전 소득(근로·사업·임대·이자·배당·연금 합산).",
      "6개월 이상 유지된 100만 원 이상 순자산(부채 제외)의 5%도 소득으로 인정.",
      "신청인 또는 자녀가 중증질환(산정특례) 또는 중증장애인인 경우 소득 요건 면제."
    ],
    checkTitle: "✅ 나도 F-2-15 변경이 가능할까요?",
    checkIntro: "아래 6개 질문에 예 / 아니오로 답해 바로 확인해 보세요.",
    questions: [
      { id: "q1", text: "1. 현재 자녀양육(F-6-2) 비자로 합법 체류 중이신가요?" },
      { id: "q2", text: "2. F-6-1, F-6-2, F-6-3 자격으로 5년 이상 계속 국내에 체류하셨나요?" },
      { id: "q3", text: "3. 최근 5년 이내 본인과 자녀 모두 해외 체류기간이 국내 체류기간보다 적은가요?" },
      { id: "q4", text: "4. 현재 자녀와 동거하며 실제로 양육하고 계신가요?" },
      { id: "q5", text: "5. 자녀가 만 19세가 되기 4개월 전 이후이며 F-6-2 체류기간이 남아 있나요?" },
      { id: "q6", text: "6. 소득이 기준 중위소득 40% 이상(또는 중증질환·장애 면제)이고 사회통합 4단계 이상(또는 81점+)을 충족하나요?" }
    ],
    yesLabel: "예",
    noLabel: "아니오",
    resultPassTitle: "🎉 기본 6가지 요건을 모두 충족합니다!",
    resultPassDesc: "'제출서류' 탭에서 준비물을 확인하고 하이코리아 방문예약을 진행하세요.",
    resultFailTitle: "⚠️ 확인·보완이 필요한 항목이 있습니다",
    resultFailDesc: "재산 5% 환산, 신청 시기, 사회통합 점수 등 보완 가능 여부를 상담으로 확인해 보세요.",
    resultProgress: "응답:",
    docsTitle: "📄 제출서류 체크리스트",
    docsIntro: "준비한 서류를 체크하세요. ▼를 누르면 상세 안내가 보입니다.",
    documents: [
      { id: "d1", title: "① 여권, 외국인등록증, 통합신청서(별지 34호)", tip: "한글 또는 영문으로 작성." },
      { id: "d2", title: "② 수수료 135,000원 + 표준규격 사진 1매(3.5×4.5cm)", tip: "자격변경 10만 원 + 등록증 3만 5천 원." },
      { id: "d3", title: "③ 체류지 입증서류", tip: "본인 명의 임대차계약서/등기부등본 또는 타인 명의 시 거주숙소제공확인서 + 제공자 신분증 사본 + 계약서." },
      { id: "d4", title: "④ 외국인 직업 신고서", tip: "현재 직업에 맞게 작성." },
      { id: "d5", title: "⑤ 자녀 명의 주민등록표 + 양육비 지출 확인서류", tip: "필요 시 카드 사용내역, 자녀와 주고받은 메시지, 주변인 확인서 등 추가 제출." },
      { id: "d6", title: "⑥ 소득금액증명 (또는 중증질환·장애 면제 서류)", tip: "부족 시 급여내역·매출비용 증빙 추가." },
      { id: "d7", title: "⑦ 사회통합프로그램 4단계 이상 확인서", tip: "KLCT 합격증, 사전평가 81점+ 점수표, KINAT/KIPRAT 합격증 중 택 1." }
    ],
    footerTitle: "다온행정사 · 비자·체류 전문 상담",
    footerDesc: "서류 준비, 소득 계산, 하이코리아 방문예약 도움이 필요하시면 연락 주세요.",
    callKr: "📞 한국 상담: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 몽골어 직통: 7212-0021 / 7255-1345",
    fbBtn: "📘 페이스북 페이지 바로가기"
  },
  my: {
    langName: "မြန်မာ", flag: "🇲🇲",
    badge: "📘 DAON Visa",
    title: "F-2-15 ဗီဇာပြောင်းလဲခြင်း လမ်းညွှန်",
    subtitle: "ကလေးအရွယ်ရောက်ပြီးသော F-6-2 မိဘများအတွက် နေထိုင်ခွင့်ဗီဇာ",
    tabs: [
      { id: "overview", label: "📋 အကျဉ်းချုပ်" },
      { id: "check", label: "✅ ကိုယ်တိုင်စစ်ဆေး" },
      { id: "docs", label: "📄 စာရွက်စာတမ်း" }
    ],
    heroCards: [
      { icon: "👤", label: "လျှောက်ထားနိုင်သူ", value: "ကိုရီးယားနိုင်ငံသားနှင့် ကွာရှင်းပြီးနောက် တရားရုံးဆုံးဖြတ်ချက်ဖြင့် မွေးဖွားသောကလေး၏ အုပ်ထိန်းခွင့်ရရှိကာ ကိုရီးယားတွင် ကလေးကို ကိုယ်တိုင်ပြုစုပျိုးထောင်နေသော F-6-2 ဗီဇာကိုင်ဆောင်သူ နိုင်ငံခြားသား (ဖခင် သို့မဟုတ် မိခင်)။" },
      { icon: "📅", label: "လျှောက်ထားရမည့်အချိန်", value: "ကလေး အသက် ၁၉ နှစ်မပြည့်မီ ၄ လအလိုမှစ၍ F-6-2 ဗီဇာသက်တမ်းမကုန်မီအထိ" },
      { icon: "💳", label: "ဗီဇာကြေး", value: "စုစုပေါင်း 135,000 ဝမ် (ဗီဇာပြောင်း 100,000₩ + ကတ် 35,000₩)" },
      { icon: "🏢", label: "လျှောက်ထားရန်နေရာ", value: "HiKorea (hikorea.go.kr) တွင် ကြိုတင်ရက်ချိန်းယူပြီး သက်ဆိုင်ရာ လဝကရုံးသို့ ကိုယ်တိုင်သွားရောက်လျှောက်ထားပါ" }
    ],
    reqSectionTitle: "📌 မဖြစ်မနေပြည့်စုံရမည့် အချက် ၆ ချက်",
    requirements: [
      { code: "1", title: "လက်ရှိ F-6-2 ဗီဇာရှိခြင်း", desc: "လျှောက်ထားသည့်နေ့တွင် F-6-2 ဗီဇာဖြင့် တရားဝင်နေထိုင်နေရမည်။" },
      { code: "2", title: "၅ နှစ်နှင့်အထက် ဆက်တိုက်နေထိုင်ခြင်း", desc: "F-6-1, F-6-2, F-6-3 ဗီဇာများဖြင့် ကိုရီးယားတွင် ၅ နှစ်နှင့်အထက် ဆက်တိုက်နေထိုင်ပြီးသူ။" },
      { code: "3", title: "ပြည်ပနေထိုင်ချိန် ≤ ပြည်တွင်းနေထိုင်ချိန်", desc: "လွန်ခဲ့သော ၅ နှစ်အတွင်း မိဘနှင့်ကလေး နှစ်ဦးစလုံး ပြည်ပနေထိုင်ချိန်သည် ကိုရီးယားနေထိုင်ချိန်ထက် မကျော်ရ။" },
      { code: "4", title: "ကလေးနှင့်အတူနေထိုင်ပြုစုခြင်း", desc: "ကလေးနှင့်အတူနေထိုင်ပြီး အမှန်တကယ် ပြုစုပျိုးထောင်နေရမည်။" },
      { code: "5", title: "သတ်မှတ်ကာလအတွင်း လျှောက်ထားခြင်း", desc: "ကလေး ၁၉ နှစ်မပြည့်မီ ၄ လအလိုမှ F-6-2 သက်တမ်းမကုန်မီအတွင်း။" },
      { code: "6", title: "ဝင်ငွေ + KIIP အဆင့် ၄+", desc: "ပျမ်းမျှဝင်ငွေ၏ 40%+ (ပြင်းထန်ရောဂါ/မသန်စွမ်းဖြစ်ပါက ကင်းလွတ်) + KIIP အဆင့် ၄ (သို့ 81+ မှတ်)။" }
    ],
    incomeBoxTitle: "💡 ဝင်ငွေ (40% Median Income) တွက်ချက်ပုံ",
    incomePoints: [
      "မိသားစုဦးရေ = လျှောက်ထားသူ + ကလေးအရေအတွက်။",
      "လွန်ခဲ့သော ၁ နှစ်ဝင်ငွေ (လစာ + လုပ်ငန်း + အိမ်ငှား + အတိုး + ပင်စင်)။",
      "၆ လ+ ထားရှိသော 1M₩+ ပိုင်ဆိုင်မှု (အကြွေးနုတ်) ၏ 5% ကို ဝင်ငွေအဖြစ် ထည့်တွက်သည်။",
      "ပြင်းထန်ရောဂါ (산정특례) သို့မဟုတ် ပြင်းထန်မသန်စွမ်းရှိပါက ဝင်ငွေသက်သေပြရန် မလိုပါ။"
    ],
    checkTitle: "✅ F-2-15 ဗီဇာရနိုင်မလား စစ်ဆေးပါ",
    checkIntro: "အောက်ပါမေးခွန်း ၆ ခုကို ဟုတ်/မဟုတ် ရွေးချယ်ပါ။",
    questions: [
      { id: "q1", text: "1. လက်ရှိ F-6-2 ဗီဇာဖြင့် တရားဝင်နေထိုင်နေပါသလား?" },
      { id: "q2", text: "2. F-6-1, F-6-2, F-6-3 ဖြင့် ကိုရီးယားတွင် ၅ နှစ်+ ဆက်တိုက်နေထိုင်ခဲ့ပါသလား?" },
      { id: "q3", text: "3. ၅ နှစ်အတွင်း သင်နှင့်ကလေး၏ ပြည်ပနေချိန်သည် ကိုရီးယားနေချိန်ထက် နည်းပါသလား?" },
      { id: "q4", text: "4. ကလေးနှင့်အတူနေထိုင်ပြီး ကိုယ်တိုင်ပြုစုနေပါသလား?" },
      { id: "q5", text: "5. ကလေး ၁၉ နှစ်မပြည့်မီ ၄ လအတွင်းဖြစ်ပြီး F-6-2 သက်တမ်း ကျန်နေပါသေးသလား?" },
      { id: "q6", text: "6. ဝင်ငွေ 40%+ ပြည့်မီပြီး (သို့ ကင်းလွတ်ခွင့်ရှိပြီး) KIIP အဆင့် ၄+ (သို့ 81+ မှတ်) ရှိပါသလား?" }
    ],
    yesLabel: "ဟုတ်",
    noLabel: "မဟုတ်",
    resultPassTitle: "🎉 အခြေခံအချက် ၆ ချက်လုံး ပြည့်စုံပါသည်!",
    resultPassDesc: "'စာရွက်စာတမ်း' Tab သို့သွားပြီး HiKorea ရက်ချိန်းယူပါ။",
    resultFailTitle: "⚠️ စစ်ဆေးရန် လိုအပ်သည့်အချက် ရှိနေသည်",
    resultFailDesc: "ပိုင်ဆိုင်မှု 5%၊ အချိန်ကာလ သို့မဟုတ် KIIP အတွက် တိုင်ပင်ဆွေးနွေးပါ။",
    resultProgress: "ဖြေဆိုပြီး:",
    docsTitle: "📄 လိုအပ်သော စာရွက်စာတမ်းများ",
    docsIntro: "ပြင်ဆင်ပြီးပါက အမှန်ခြစ်ပါ။ ▼ ကိုနှိပ်၍ ကြည့်ပါ။",
    documents: [
      { id: "d1", title: "① Passport, ARC, Form 34", tip: "ကိုရီးယား သို့မဟုတ် အင်္ဂလိပ်ဖြင့် ဖြည့်ပါ။" },
      { id: "d2", title: "② ကြေး 135,000₩ + ဓာတ်ပုံ ၁ ပုံ (3.5×4.5cm)", tip: "၆ လအတွင်း ရိုက်ထားသော ဓာတ်ပုံ။" },
      { id: "d3", title: "③ နေရပ်လိပ်စာ အထောက်အထား", tip: "အိမ်ငှားစာချုပ် သို့မဟုတ် နေထိုင်ခွင့်ထောက်ခံစာ + အိမ်ရှင် ID။" },
      { id: "d4", title: "④ နိုင်ငံခြားသား အလုပ်အကိုင် ကြေညာလွှာ", tip: "လက်ရှိအလုပ်အကိုင်ကို ရွေးချယ်ပါ။" },
      { id: "d5", title: "⑤ ကလေး၏ 주민등록표 + ပြုစုစရိတ် အထောက်အထား", tip: "လိုအပ်ပါက ကတ်သုံးစွဲမှု၊ မက်ဆေ့ချ်၊ ပတ်ဝန်းကျင်ထောက်ခံစာ။" },
      { id: "d6", title: "⑥ ဝင်ငွေစာရွက် (소득금액증명)", tip: "မပြည့်ပါက လစာစာရွက်ထပ်ထည့်ပါ။ ကင်းလွတ်ခွင့်ရှိပါက ဆေးစာတင်ပါ။" },
      { id: "d7", title: "⑦ KIIP အဆင့် ၄+ အထောက်အထား", tip: "KLCT, Pre-test 81+ သို့မဟုတ် KINAT / KIPRAT။" }
    ],
    footerTitle: "다온행정사 · DAON Visa & Immigration",
    footerDesc: "စာရွက်စာတမ်းနှင့် HiKorea ရက်ချိန်းအတွက် ဆက်သွယ်ပါ။",
    callKr: "📞 Korea: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 Office: 7212-0021 / 7255-1345",
    fbBtn: "📘 Facebook Page"
  },
  bn: {
    langName: "বাংলা", flag: "🇧🇩",
    badge: "📘 DAON Visa",
    title: "F-2-15 ভিসা পরিবর্তন গাইড",
    subtitle: "সন্তান প্রাপ্তবয়স্ক হলে F-6-2 অভিভাবকের রেসিডেন্স ভিসা পরিবর্তন",
    tabs: [
      { id: "overview", label: "📋 সারসংক্ষেপ" },
      { id: "check", label: "✅ যোগ্যতা যাচাই" },
      { id: "docs", label: "📄 কাগজপত্র" }
    ],
    heroCards: [
      { icon: "👤", label: "আবেদনের যোগ্য কারা", value: "কোরিয়ান নাগরিকের সাথে বিবাহবিচ্ছেদের পর আদালতের সিদ্ধান্তে যৌথ সন্তানের অভিভাবকত্ব প্রাপ্ত হয়ে কোরিয়ায় নিজে সন্তান লালন-পালনকারী F-6-2 ভিসাধারী বিদেশি নাগরিক (পিতা বা মাতা)।" },
      { icon: "📅", label: "আবেদনের সময়", value: "সন্তান ১৯ বছর পূর্ণ হওয়ার ৪ মাস আগে থেকে F-6-2 ভিসার মেয়াদ শেষ হওয়ার আগ পর্যন্ত" },
      { icon: "💳", label: "ভিসা ফি", value: "মোট 135,000 ওন (পরিবর্তন 100,000₩ + নতুন কার্ড 35,000₩)" },
      { icon: "🏢", label: "কোথায় আবেদন করবেন", value: "HiKorea (hikorea.go.kr)-তে আগে থেকে অ্যাপয়েন্টমেন্ট নিয়ে সংশ্লিষ্ট ইমিগ্রেশন অফিসে সরাসরি আবেদন করুন" }
    ],
    reqSectionTitle: "📌 ৬টি আবশ্যিক শর্ত",
    requirements: [
      { code: "1", title: "বৈধ F-6-2 ভিসা", desc: "আবেদনের তারিখে F-6-2 ভিসায় বৈধভাবে বসবাস করতে হবে।" },
      { code: "2", title: "৫+ বছর একটানা বসবাস", desc: "F-6-1, F-6-2, F-6-3 ভিসায় ৫ বছর বা তার বেশি একটানা কোরিয়ায় বসবাস।" },
      { code: "3", title: "বিদেশে অবস্থান ≤ কোরিয়ায় অবস্থান", desc: "গত ৫ বছরে আবেদনকারী ও সন্তান উভয়ের বিদেশে অবস্থান কোরিয়ায় অবস্থানের চেয়ে বেশি হওয়া যাবে না।" },
      { code: "4", title: "সন্তানের সাথে বসবাস ও লালন-পালন", desc: "সন্তানের সাথে একসাথে থেকে বাস্তবে লালন-পালন করতে হবে।" },
      { code: "5", title: "নির্ধারিত সময়ের মধ্যে আবেদন", desc: "সন্তান ১৯ বছর হওয়ার ৪ মাস আগে থেকে F-6-2 মেয়াদ শেষের মধ্যে।" },
      { code: "6", title: "আয় ও KIIP শর্ত", desc: "গড় আয়ের ৪০%+ (গুরুতর অসুস্থতা/প্রতিবন্ধীতায় ছাড়) + KIIP লেভেল ৪+ (বা প্রি-টেস্ট ৮১+)।" }
    ],
    incomeBoxTitle: "💡 আয় (গড় আয়ের ৪০%) হিসাবের নিয়ম",
    incomePoints: [
      "পরিবারের সদস্য = আবেদনকারী + সন্তান সংখ্যা।",
      "গত ১ বছরের কর-পূর্ব আয় (বেতন, ব্যবসা, ভাড়া, সুদ, পেনশন)।",
      "৬+ মাস ধরে রাখা ১M₩+ নিট সম্পদের (ঋণ বাদে) ৫% আয় হিসেবে গণ্য হয়।",
      "গুরুতর অসুস্থতা (산정특례) বা প্রতিবন্ধীতা থাকলে আয়ের শর্ত মওকুফ।"
    ],
    checkTitle: "✅ আপনি কি F-2-15 ভিসার জন্য যোগ্য?",
    checkIntro: "নিচের ৬টি প্রশ্নের হ্যাঁ / না উত্তর দিন।",
    questions: [
      { id: "q1", text: "1. আপনি কি বর্তমানে F-6-2 ভিসায় বৈধভাবে কোরিয়ায় আছেন?" },
      { id: "q2", text: "2. F-6-1/2/3 ভিসায় আপনি কি ৫+ বছর একটানা কোরিয়ায় থেকেছেন?" },
      { id: "q3", text: "3. গত ৫ বছরে আপনার ও সন্তানের বিদেশে থাকার সময় কি কোরিয়ার চেয়ে কম?" },
      { id: "q4", text: "4. আপনি কি বর্তমানে সন্তানের সাথে থেকে লালন-পালন করছেন?" },
      { id: "q5", text: "5. সন্তান ১৯ বছর হওয়ার ৪ মাসের মধ্যে আছেন এবং F-6-2 মেয়াদ কি এখনো আছে?" },
      { id: "q6", text: "6. আয় ৪০%+ (বা ছাড়প্রাপ্ত) এবং KIIP লেভেল ৪+ (বা ৮১+ নম্বর) আছে কি?" }
    ],
    yesLabel: "হ্যাঁ",
    noLabel: "না",
    resultPassTitle: "🎉 আপনি ৬টি মূল শর্তই পূরণ করেছেন!",
    resultPassDesc: "'কাগজপত্র' ট্যাবে গিয়ে ডকুমেন্ট প্রস্তুত করুন এবং HiKorea বুকিং দিন।",
    resultFailTitle: "⚠️ কিছু শর্ত যাচাই করা প্রয়োজন",
    resultFailDesc: "সম্পদের ৫% হিসাব, সময় বা KIIP নিয়ে পরামর্শের জন্য যোগাযোগ করুন।",
    resultProgress: "উত্তর:",
    docsTitle: "📄 প্রয়োজনীয় কাগজপত্র",
    docsIntro: "প্রস্তুত হলে টিক দিন। ▼ চাপলে বিস্তারিত দেখাবে।",
    documents: [
      { id: "d1", title: "① পাসপোর্ট, ARC, ফর্ম ৩৪", tip: "কোরিয়ান বা ইংরেজিতে পূরণ করুন।" },
      { id: "d2", title: "② ফি 135,000₩ + ১টি ছবি (3.5×4.5cm)", tip: "গত ৬ মাসের মধ্যে তোলা ছবি।" },
      { id: "d3", title: "③ বাসস্থানের প্রমাণপত্র", tip: "ভাড়ার চুক্তি বা বাসস্থান নিশ্চিতকরণ ফর্ম + মালিকের আইডি।" },
      { id: "d4", title: "④ বিদেশী পেশা ঘোষণা ফর্ম", tip: "বর্তমান পেশা নির্বাচন করুন।" },
      { id: "d5", title: "⑤ সন্তানের 주민등록표 + লালন-পালন খরচের প্রমাণ", tip: "প্রয়োজনে কার্ড স্টেটমেন্ট, চ্যাট বা প্রতিবেশীর প্রত্যয়ন।" },
      { id: "d6", title: "⑥ আয় সনদ (소득금액증명)", tip: "কম হলে বেতনের কাগজ দিন; ছাড়প্রাপ্ত হলে মেডিকেল কাগজ।" },
      { id: "d7", title: "⑦ KIIP লেভেল ৪+ সনদ", tip: "KLCT, প্রি-টেস্ট ৮১+ বা KINAT / KIPRAT।" }
    ],
    footerTitle: "다온행정사 · DAON Visa & Immigration",
    footerDesc: "কাগজপত্র, আয় হিসাব বা HiKorea বুকিংয়ে সাহায্যের জন্য যোগাযোগ করুন।",
    callKr: "📞 কোরিয়া: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 অফিস: 7212-0021 / 7255-1345",
    fbBtn: "📘 Facebook পেজ"
  }
};

function getInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("lang");
  if (q && DATA[q]) return q;
  if (window.DEFAULT_LANG && DATA[window.DEFAULT_LANG]) return window.DEFAULT_LANG;
  return "mn";
}

let state = {
  lang: getInitialLang(),
  tab: "overview",
  answers: {},
  checkedDocs: {},
  openTips: {}
};

var TAP_HINT = {"mn":"👇 Дарж дэлгэрэнгүй шалгана уу","ko":"👇 항목을 눌러서 확인하세요","en":"👇 Tap each tab to check","vi":"👇 Chạm từng mục để xem","ru":"👇 Нажмите на раздел, чтобы проверить","my":"👇 အသေးစိတ် ကြည့်ရန် နှိပ်ပါ","bn":"👇 দেখতে প্রতিটি ট্যাবে ট্যাপ করুন","uz":"👇 Tekshirish uchun boʻlimga bosing","ur":"👇 دیکھنے کے لیے ہر ٹیب پر ٹیپ کریں","th":"👇 แตะแต่ละหัวข้อเพื่อตรวจสอบ","km":"👇 ចុចលើផ្នែកនីមួយៗដើម្បីពិនិត្យ","tl":"👇 Pindutin ang bawat tab para tingnan"};
function render() {
  const d = DATA[state.lang];
  document.title = d.title;
  const app = document.getElementById("app");
  const totalQ = d.questions.length;
  const answeredCount = Object.keys(state.answers).length;
  const allYes = answeredCount === totalQ && d.questions.every(q => state.answers[q.id] === "yes");
  const hasNo = d.questions.some(q => state.answers[q.id] === "no");

  app.innerHTML = `
    <div class="topbar">
      <a class="fb-badge" href="https://www.facebook.com/MonKoreaLaw" target="_blank" rel="noopener">${d.badge}</a>
      <div class="lang-hint">Tap a flag to change language 👇</div>
      <div class="lang-switch">
        ${Object.keys(DATA).map(code => `
          <button class="lang-btn ${state.lang === code ? "active" : ""}" onclick="setLang('${code}')">${DATA[code].flag} ${DATA[code].langName}</button>
        `).join("")}
      </div>
    </div>

    <header class="hero">
      <h1>${d.title}</h1>
      <p>${d.subtitle}</p>
    </header>

    <div class="tap-hint">${TAP_HINT[state.lang] || TAP_HINT.en}</div>
    <nav class="tabs">
      ${d.tabs.map(t => `
        <button class="tab-btn ${state.tab === t.id ? "active" : ""}" onclick="setTab('${t.id}')">${t.label}</button>
      `).join("")}
    </nav>

    <main class="content">
      ${state.tab === "overview" ? `
        <div class="grid-cards">
          ${d.heroCards.map(c => `
            <div class="info-card">
              <div class="info-head"><span>${c.icon}</span><strong>${c.label}</strong></div>
              <div class="info-val">${c.value}</div>
            </div>
          `).join("")}
        </div>
        <h2 class="sec-title">${d.reqSectionTitle}</h2>
        <div class="req-list">
          ${d.requirements.map(r => `
            <div class="req-item">
              <div class="req-num">${r.code}</div>
              <div>
                <div class="req-title">${r.title}</div>
                <div class="req-desc">${r.desc}</div>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="tip-box">
          <h3>${d.incomeBoxTitle}</h3>
          <ul>
            ${d.incomePoints.map(p => `<li>${p}</li>`).join("")}
          </ul>
        </div>
      ` : ""}

      ${state.tab === "check" ? `
        <div class="panel">
          <h2>${d.checkTitle}</h2>
          <p class="muted">${d.checkIntro} (${d.resultProgress} ${answeredCount}/${totalQ})</p>
          <div class="q-list">
            ${d.questions.map(q => {
              const ans = state.answers[q.id];
              return `
                <div class="q-card">
                  <div class="q-text">${q.text}</div>
                  <div class="q-actions">
                    <button class="ans-btn yes ${ans === "yes" ? "selected" : ""}" onclick="setAnswer('${q.id}','yes')">✅ ${d.yesLabel}</button>
                    <button class="ans-btn no ${ans === "no" ? "selected" : ""}" onclick="setAnswer('${q.id}','no')">❌ ${d.noLabel}</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          ${answeredCount === totalQ ? `
            <div class="result-box ${allYes ? "pass" : "warn"}">
              <h3>${allYes ? d.resultPassTitle : d.resultFailTitle}</h3>
              <p>${allYes ? d.resultPassDesc : d.resultFailDesc}</p>
            </div>
          ` : hasNo ? `
            <div class="result-box warn">
              <h3>${d.resultFailTitle}</h3>
              <p>${d.resultFailDesc}</p>
            </div>
          ` : ""}
        </div>
      ` : ""}

      ${state.tab === "docs" ? `
        <div class="panel">
          <h2>${d.docsTitle}</h2>
          <p class="muted">${d.docsIntro} (${Object.values(state.checkedDocs).filter(Boolean).length}/${d.documents.length})</p>
          <div class="doc-list">
            ${d.documents.map(doc => {
              const checked = !!state.checkedDocs[doc.id];
              const tipOpen = !!state.openTips[doc.id];
              return `
                <div class="doc-card ${checked ? "done" : ""}">
                  <div class="doc-row">
                    <input type="checkbox" id="${doc.id}" ${checked ? "checked" : ""} onchange="toggleDoc('${doc.id}')" />
                    <label for="${doc.id}" class="doc-title">${doc.title}</label>
                    <button class="tip-toggle" onclick="toggleTip('${doc.id}')">${tipOpen ? "▲" : "▼"}</button>
                  </div>
                  ${tipOpen ? `<div class="doc-tip">${doc.tip}</div>` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>
      ` : ""}
    </main>

    <footer class="footer-cta">
      <div class="footer-title">${d.footerTitle}</div>
      <div class="footer-desc">${d.footerDesc}</div>
      <div class="footer-lines">
        <div>${d.callKr}</div>
        <div>${d.callMn}</div>
      </div>
      <a class="cta-btn" href="https://www.facebook.com/MonKoreaLaw" target="_blank" rel="noopener">${d.fbBtn}</a>
    </footer>
  `;
}

window.setLang = (code) => {
  state.lang = code;
  try { history.replaceState(null, "", "/" + code); } catch (e) {}
  render();
};
window.setTab = (id) => { state.tab = id; render(); };
window.setAnswer = (qid, val) => { state.answers[qid] = val; render(); };
window.toggleDoc = (did) => { state.checkedDocs[did] = !state.checkedDocs[did]; render(); };
window.toggleTip = (did) => { state.openTips[did] = !state.openTips[did]; render(); };

render();
