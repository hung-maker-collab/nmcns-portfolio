import type { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  updatedAt: '2026-12-27T08:15:00.000Z',
  profile: {
    fullName: 'Đinh Công Quang Hưng',
    studentId: '26041443',
    className: '26C9 · VNU1001 QHF 1 (Nhóm 17)',
    university: 'Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS - VNU)',
    major: 'Ngôn ngữ & Văn hóa Trung Quốc',
    semester: 'Học kỳ I · 2026–2027',
    courseName: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo — VNU1001 QHF 1 (Nhóm 17)',
    email: '26041443@vnu.edu.vn',
    headline:
      'Tổng hợp hành trình học tập công nghệ số và ứng dụng AI trong ngôn ngữ & văn hóa Trung Quốc.',
    bio: 'Em tên là Đinh Công Quang Hưng (MSSV 26041443), sinh viên lớp 26C9, Khoa Ngôn ngữ & Văn hóa Trung Quốc, Trường Đại học Ngoại ngữ – Đại học Quốc gia Hà Nội (ULIS – VNU). Trong học phần VNU1001, em tập trung tìm hiểu và thực hành cách công cụ số cùng trí tuệ nhân tạo hỗ trợ quản lý dữ liệu, nghiên cứu học thuật, thiết kế học liệu tiếng Trung cá nhân hóa và cộng tác nhóm có trách nhiệm.',
    interests: [
      'Ngôn ngữ & Văn hóa Trung Quốc',
      'Thư pháp & di sản Á Đông',
      'Thiết kế học liệu HSK bằng AI',
      'Sáng tạo nội dung & công nghệ số',
    ],
    learningGoals: [
      'Thành thạo kỹ năng quản lý tệp, thư mục khoa học và tìm kiếm – đánh giá nguồn học thuật đáng tin cậy.',
      'Hiểu bản chất cách đặt lệnh (Prompt Engineering) để kiểm soát độ chính xác ngôn ngữ và tránh ảo giác AI.',
      'Ứng dụng AI tạo sinh để thiết kế bài thuyết trình, học liệu tiếng Trung HSK cá nhân hóa và hợp tác nhóm hiệu quả.',
      'Giữ vững liêm chính học thuật, bảo mật dữ liệu và tư duy phản biện theo chính sách ĐHQGHN – ULIS.',
    ],
    portfolioGoals: [
      'Tập hợp trọn bộ 7 báo cáo & sản phẩm học liệu em đã thực hiện trong một giao diện sáng sủa, trực quan và dễ tra cứu.',
      'Ghi lại đầy đủ mục tiêu, quy trình, bảng so sánh, hình ảnh minh họa và đường dẫn tới từng file PDF báo cáo gốc để thầy cô thuận tiện theo dõi.',
      'Xây dựng hồ sơ năng lực số phục vụ học tập chuyên ngành Ngôn ngữ Trung Quốc và nghiên cứu sau này của em.',
    ],
    careerDirection:
      'Phát triển chuyên môn Ngôn ngữ & Văn hóa Trung Quốc gắn với năng lực ứng dụng công nghệ số và AI có kiểm soát trong giảng dạy, biên – phiên dịch và xây dựng học liệu tương tác.',
  },
  projects: [
    {
      id: 'task-1',
      index: 1,
      code: 'BT1 · Mục 1.4',
      chapterTitle: 'Bài 1: Máy tính và các thiết bị ngoại vi',
      shortTitle: 'Quản lý tệp & thư mục',
      fullTitle: 'Bài thực hành thao tác cơ bản với tệp tin và thư mục',
      cartridgeColor: 'lime',
      subtitle: '12 bước thực hành trên Windows File Explorer (ghi hình bằng Steps Recorder)',
      completedDate: '17/10/2026',
      reportLabel: 'Bài thực hành Nhập môn Công nghệ số — Đinh Công Quang Hưng',
      objective:
        'Thực hành thành thạo các thao tác cốt lõi quản lý tệp tin và thư mục trên Windows File Explorer (mở, truy cập ổ đĩa, tạo mới, đổi tên, sao chép, di chuyển, xóa tạm, xóa vĩnh viễn và khôi phục từ Recycle Bin), có minh chứng từng bước bằng công cụ Steps Recorder.',
      processSummary:
        'Thực hiện tuần tự 12 thao tác trên ổ đĩa không phải hệ thống (New Volume D:) ngày 17/10/2026: tạo thư mục gốc ThucHanh_DinhCongQuangHung, tạo tệp GhiChu.txt và đổi tên thành GhiChuQuanTrong.txt, tạo thư mục con TaiLieu, sao chép tệp bằng Copy/Paste, tạo và di chuyển DiChuyen.txt bằng Cut/Paste, xóa vào Recycle Bin, xóa vĩnh viễn bằng Shift + Delete có xác nhận cảnh báo, và khôi phục tệp từ Thùng rác.',
      keyTakeaway:
        'Lưu trữ tài liệu học tập trên ổ đĩa riêng (D:) kết hợp đặt tên rõ nghĩa không dấu và hiểu rõ cơ chế Recycle Bin giúp giảm rủi ro mất dữ liệu quan trọng khi thao tác hằng ngày.',
      highlights: [
        {
          type: 'tree',
          title: 'Cấu trúc thư mục thực hành trên ổ D:',
          caption: 'Minh họa tổ chức tệp tin và thư mục sau chuỗi 12 thao tác thực hành ngày 17/10/2026.',
          treeText: `New Volume (D:)/
└── ThucHanh_DinhCongQuangHung/
    ├── GhiChuQuanTrong.txt          (đã đổi tên từ GhiChu.txt)
    └── TaiLieu/
        ├── GhiChuQuanTrong.txt      (bản sao bằng Copy & Paste → đã xóa & khôi phục)
        └── DiChuyen.txt             (chuyển bằng Cut & Paste → đã xóa bằng Shift+Delete)`,
          notes: [
            'Sử dụng tổ hợp phím Windows + E để mở nhanh File Explorer và chọn ổ đĩa dữ liệu D: thay vì ổ hệ thống C:.',
            'Ghi lại toàn bộ bằng chứng trực quan các bước click chuột và hộp thoại xác nhận qua Microsoft Steps Recorder.',
            'Phân biệt rõ Delete (đưa vào Thùng rác, có thể Restore) và Shift + Delete (xóa vĩnh viễn không qua Recycle Bin).',
          ],
        },
        {
          type: 'steps',
          title: 'Nhật ký chi tiết 12 thao tác thực hành trên File Explorer',
          caption: 'Trích đầy đủ từ báo cáo PDF 13 trang có ảnh chụp minh chứng Microsoft Steps Recorder cho từng bước (17/10/2026).',
          items: [
            { step: 'Bước 01', title: 'Mở File Explorer', detail: 'Nhấn tổ hợp phím Windows + E (hoặc nhấn biểu tượng thư mục trên Taskbar) để mở trình quản lý tệp Windows File Explorer.', tool: 'Win + E' },
            { step: 'Bước 02', title: 'Truy cập ổ đĩa D: (New Volume)', detail: 'Trong thanh điều hướng bên trái chọn This PC, sau đó mở ổ đĩa dữ liệu không phải ổ hệ thống New Volume (D:).', tool: 'This PC → D:' },
            { step: 'Bước 03', title: 'Tạo thư mục thực hành mới', detail: 'Nhấp chuột phải vào vùng trống trên ổ D:, chọn New → Folder và nhập tên thư mục không dấu ThucHanh_DinhCongQuangHung.', tool: 'New → Folder' },
            { step: 'Bước 04', title: 'Mở thư mục vừa tạo', detail: 'Nhấp đúp chuột trái (double-click) để đi vào bên trong thư mục D:\\ThucHanh_DinhCongQuangHung.', tool: 'Double-click' },
            { step: 'Bước 05', title: 'Tạo tệp văn bản GhiChu.txt', detail: 'Nhấp chuột phải trong thư mục → New → Text Document, đặt tên tệp ban đầu là GhiChu.txt (dung lượng 0 KB).', tool: 'Text Document' },
            { step: 'Bước 06', title: 'Đổi tên tệp (Rename)', detail: 'Chọn tệp GhiChu.txt, nhấn F2 (hoặc chuột phải → Rename) và đổi tên thành GhiChuQuanTrong.txt.', tool: 'Rename (F2)' },
            { step: 'Bước 07', title: 'Tạo thư mục con TaiLieu', detail: 'Trong thư mục gốc ThucHanh_DinhCongQuangHung, tạo thêm một thư mục con mới và đặt tên là TaiLieu.', tool: 'New → Folder' },
            { step: 'Bước 08', title: 'Sao chép tệp (Copy & Paste)', detail: 'Chọn GhiChuQuanTrong.txt → Ctrl + C → mở thư mục TaiLieu → Ctrl + V để tạo bản sao độc lập (bản gốc vẫn còn ở thư mục cha).', tool: 'Ctrl+C / Ctrl+V' },
            { step: 'Bước 09', title: 'Tạo & di chuyển tệp (Cut & Paste)', detail: 'Tạo tệp DiChuyen.txt ở thư mục gốc, dùng Ctrl + X (Cut) và dán Ctrl + V vào TaiLieu để chuyển hẳn vị trí tệp.', tool: 'Ctrl+X / Ctrl+V' },
            { step: 'Bước 10', title: 'Xóa tạm vào Thùng rác (Delete)', detail: 'Chọn bản sao GhiChuQuanTrong.txt bên trong TaiLieu, nhấn Delete — tệp được chuyển vào Recycle Bin và vẫn có thể khôi phục.', tool: 'Delete' },
            { step: 'Bước 11', title: 'Xóa vĩnh viễn (Shift + Delete)', detail: 'Chọn DiChuyen.txt → nhấn Shift + Delete → hộp thoại cảnh báo “Are you sure you want to permanently delete this file?” hiện ra → nhấn Yes.', tool: 'Shift + Delete' },
            { step: 'Bước 12', title: 'Khôi phục tệp từ Recycle Bin', detail: 'Mở Recycle Bin trên màn hình Desktop, chọn tệp GhiChuQuanTrong.txt vừa xóa ở Bước 10 và nhấn Restore để trả về đúng vị trí cũ trong TaiLieu.', tool: 'Restore' },
          ],
        },
        {
          type: 'table',
          title: 'Đối chiếu trạng thái dữ liệu sau 12 thao tác thực hành',
          caption: 'Kiểm tra kết quả cuối cùng của từng tệp tin và thư mục để chứng minh thao tác đúng quy trình.',
          headers: ['Đối tượng', 'Thao tác đã áp dụng', 'Trạng thái cuối cùng', 'Ghi chú an toàn'],
          rows: [
            ['ThucHanh_DinhCongQuangHung/', 'Tạo mới (Bước 3)', 'Còn nguyên trên ổ D:', 'Tách biệt hoàn toàn khỏi ổ hệ thống C:.'],
            ['GhiChuQuanTrong.txt (bản gốc)', 'Tạo → Đổi tên (Bước 5–6)', 'Nằm tại thư mục gốc', 'Không bị ảnh hưởng khi xóa bản sao.'],
            ['TaiLieu/GhiChuQuanTrong.txt', 'Copy → Delete → Restore (Bước 8, 10, 12)', 'Đã khôi phục về TaiLieu/', 'Minh chứng Recycle Bin hoạt động an toàn.'],
            ['TaiLieu/DiChuyen.txt', 'Tạo → Cut/Paste → Shift+Delete (Bước 9, 11)', 'Đã xóa vĩnh viễn', 'Không xuất hiện trong Recycle Bin.'],
          ],
        },
        {
          type: 'text-list',
          title: 'Quy tắc đặt tên & tư duy tổ chức dữ liệu',
          items: [
            {
              heading: 'Tách ổ dữ liệu khỏi hệ điều hành',
              body: 'Lưu toàn bộ bài học trên ổ New Volume (D:) thay vì Desktop/Documents (ổ C:) để bảo vệ dữ liệu nếu Windows gặp sự cố hoặc cần cài lại.',
            },
            {
              heading: 'Quy tắc đặt tên không dấu, rõ nghĩa (PascalCase)',
              body: 'Dùng dạng ThucHanh_DinhCongQuangHung và GhiChuQuanTrong.txt giúp tránh lỗi mã hóa ký tự tiếng Việt khi chia sẻ qua các nền tảng, đồng thời nhận diện ngay chủ sở hữu và mục đích tệp.',
            },
            {
              heading: 'Mở rộng chuẩn đặt tên cho cả học kỳ',
              body: 'Em áp dụng tiếp quy ước [MãMôn]_[Tuần/BT]_[NộiDung]_[PhiênBản] (VD: VNU1001_BT4_Nhom17_V2) cùng độ sâu 2–3 tầng thư mục để tìm lại tệp chỉ trong vài giây.',
            },
            {
              heading: 'Tư duy an toàn khi thao tác xóa',
              body: 'Luôn ưu tiên Delete thông thường để còn cơ hội Restore trong Recycle Bin; chỉ dùng Shift + Delete khi đã kiểm tra chắc chắn tệp nháp không còn giá trị.',
            },
          ],
        },
      ],
      reportFiles: [],
      evidenceImages: [
        {
          id: 'ev-1-1',
          dataUrl: '/assets/evidence/bt1_p02_folder.png',
          caption: 'Bước 3 — Tạo thư mục mới ThucHanh_DinhCongQuangHung trên ổ D: (ảnh chụp từ Steps Recorder).',
          alt: 'Tạo thư mục mới trên File Explorer — Bài 1',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-1-2',
          dataUrl: '/assets/evidence/bt1_p08_copy.png',
          caption: 'Bước 8 — Sao chép (Copy & Paste) tệp GhiChuQuanTrong.txt vào thư mục con TaiLieu.',
          alt: 'Sao chép tệp vào thư mục TaiLieu — Bài 1',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-1-3',
          dataUrl: '/assets/evidence/bt1_p12_shiftdel.png',
          caption: 'Bước 11 — Hộp thoại cảnh báo xóa vĩnh viễn tệp DiChuyen.txt bằng tổ hợp phím Shift + Delete.',
          alt: 'Cảnh báo xóa vĩnh viễn Shift+Delete — Bài 1',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-1-4',
          dataUrl: '/assets/evidence/bt1_p13_restore.png',
          caption: 'Bước 12 — Khôi phục (Restore) tệp đã xóa từ Recycle Bin về vị trí ban đầu.',
          alt: 'Khôi phục tệp từ Thùng rác — Bài 1',
          isSamplePlaceholder: false,
        },
      ],
      externalLinks: [
        {
          id: 'ln-1-1',
          label: 'Mở file PDF báo cáo gốc (13 trang — Steps Recorder)',
          kind: 'PDF',
          url: '/assets/aistudio/tmpbm0iko_bai-thuc-hanh-nhap-mon-cong-nghe-so---dinh-cong-quang-hung---26041443_b38a1ed8.pdf',
        },
      ],
    },
    {
      id: 'task-2',
      index: 2,
      code: 'BT2 · Mục 2.4',
      chapterTitle: 'Bài 2: Khai thác dữ liệu và thông tin',
      shortTitle: 'Tìm kiếm & đánh giá tin',
      fullTitle: 'Tìm kiếm và đánh giá thông tin học thuật: Thư pháp Trung Quốc',
      cartridgeColor: 'cyan',
      subtitle: '11 nguồn học thuật từ Google Scholar, UNESCO, PubMed, PLOS, Oxford & Wiley',
      completedDate: '25/10/2026',
      reportLabel: 'Báo cáo Bài tập 2 — Thư pháp Trung Quốc & bằng chứng nhận thức',
      objective:
        'Nghiên cứu học thuật về thẩm mỹ, di sản văn hóa và tác động nhận thức (chú ý, trí nhớ, hoạt động não bộ) của thư pháp Trung Quốc (书法, shūfǎ). Phân biệt rõ giá trị văn hóa – lịch sử với các tuyên bố lợi ích nhận thức cần bằng chứng thực nghiệm.',
      processSummary:
        'Tìm kiếm và sàng lọc trên Google Scholar, trang chính thức UNESCO, PubMed, PLOS, Oxford Academic và Wiley với 6 cụm từ khóa (“thư pháp Trung Quốc”, “Chinese calligraphy”, “calligraphy aesthetics”, “Chinese calligraphic handwriting attention memory”, “calligraphy fMRI”, “intangible cultural heritage”). Chọn lọc 11 nguồn có DOI/URL gốc: 7 bài báo khoa học, 2 sách chuyên khảo/học thuật và 2 tư liệu tổ chức/khái niệm.',
      keyTakeaway:
        'Các nghiên cứu thực nghiệm gợi ý mối liên hệ giữa luyện viết thư pháp với chú ý, trí nhớ và hoạt động não bộ, nhưng phần lớn có mẫu đặc thù hoặc thiết kế cắt ngang nên chưa đủ kết luận nhân quả phổ quát cho mọi người học.',
      highlights: [
        {
          type: 'table',
          title: 'Đánh giá độ tin cậy 11 nguồn tài liệu học thuật',
          caption: 'Chấm lọc dựa trên uy tín tác giả/nhà xuất bản, minh bạch phương pháp, khả năng truy nguyên DOI/URL và mức độ phù hợp.',
          headers: ['Nguồn tài liệu', 'Loại nguồn', 'Tin cậy', 'Ưu điểm chính', 'Hạn chế cần lưu ý'],
          rows: [
            ['Chan et al. (2017)', 'Thử nghiệm ngẫu nhiên', 'Rất cao', '99 người tham gia, có nhóm đối chứng, theo dõi 6 tháng.', 'Mẫu người lớn tuổi có nguy cơ suy giảm nhận thức; khó suy rộng sang sinh viên.'],
            ['Chen et al. (2017)', 'Bài báo PLOS ONE', 'Rất cao', 'So sánh nhóm luyện lâu năm và đối chứng, đo chức năng điều hành & fMRI.', 'Thiết kế cắt ngang chỉ cho thấy liên hệ, chưa chứng minh nhân quả.'],
            ['Chen et al. (2019)', 'Bài báo PLOS ONE', 'Rất cao', 'Kết hợp kiểm tra chú ý với ảnh chụp cấu trúc não (VBM).', 'Cỡ mẫu tương đối nhỏ, không nên diễn giải thành lợi ích phổ quát.'],
            ['He et al. (2021)', 'Nghiên cứu fMRI', 'Cao', 'Kiểm tra vai trò quan sát hành động viết với đánh giá thẩm mỹ.', 'Tình huống thí nghiệm hẹp, không đại diện mọi trải nghiệm nghệ thuật.'],
            ['Chiang Yee (1973)', 'Sách Harvard UP', 'Cao', 'Trình bày kỹ thuật, đường nét và thẩm mỹ nền tảng sâu sắc.', 'Xuất bản lâu năm, hợp làm khung nền hơn là thực hành đương đại.'],
            ['Shi, X. (2023)', 'Bài báo triết học', 'Rất cao', 'Phân tích khái niệm hình-thể, thân-tâm và thưởng thức thư pháp.', 'Lập luận thẩm mỹ, không phải thử nghiệm đo tác động nhận thức.'],
            ['UNESCO (2009)', 'Hồ sơ di sản #00216', 'Rất cao', 'Nguồn chính thức ghi danh Di sản văn hóa phi vật thể nhân loại.', 'Mục tiêu bảo vệ di sản, không đánh giá hiệu quả bằng thực nghiệm.'],
            ['Visual Informatics (2022)', 'Bài báo khoa học', 'Cao', 'Phân tích mạng chức năng não trong trải nghiệm thẩm mỹ.', 'Cần kiểm tra chi tiết tác giả trên bản gốc khi trích dẫn.'],
            ['Kao, Xu & Kao (2021)', 'Bài tổng quan', 'Cao', 'Kết nối thư pháp với tâm lý học và tư tưởng Nho gia.', 'Một số khẳng định rộng về tính cách cần đọc thận trọng.'],
            ['Ravasio, M. (2026)', 'Bài báo triết học', 'Cao', 'Khung phân tích mới về thư pháp như trình diễn và tiến trình.', 'Trọng tâm khái niệm, không đánh giá giảng dạy trong lớp học.'],
            ['Xue, L. ed. (2026)', 'Sách Springer Nature', 'Cao', 'Khai thác văn kim thạch và hiện vật lịch sử tiến trình chữ viết.', 'Thiên về tư liệu lịch sử, không trực tiếp đo nhận thức.'],
          ],
        },
        {
          type: 'table',
          title: 'Chiến lược 5 toán tử tìm kiếm nâng cao áp dụng cho đề tài',
          caption: 'Các toán tử chuẩn để khoanh vùng đúng nguồn học thuật uy tín và loại bỏ thông tin nhiễu thương mại.',
          headers: ['Toán tử', 'Cú pháp minh họa với đề tài', 'Tác dụng lọc & đánh giá'],
          rows: [
            ['"..." (cụm từ chính xác)', '"Chinese calligraphic handwriting" "attention"', 'Ép công cụ chỉ trả về tài liệu chứa đúng cụm thuật ngữ nghiên cứu, giảm kết quả lan man về luyện viết thông thường.'],
            ['site: (giới hạn tên miền)', 'site:ich.unesco.org "Chinese calligraphy"', 'Truy vết trực tiếp hồ sơ di sản chính thức (#00216) và kho bài báo gốc (site:journals.plos.org, site:pubmed.ncbi.nlm.nih.gov).'],
            ['filetype: (định dạng tệp)', 'filetype:pdf "Chinese calligraphy" fMRI', 'Ưu tiên thu về bài báo toàn văn, luận văn hoặc báo cáo học thuật có thể kiểm tra phương pháp và danh mục tham khảo.'],
            ['AND / OR (kết hợp logic)', '"calligraphy" AND ("memory" OR "executive function")', 'Mở rộng đồng nghĩa cho biến nhận thức (OR) nhưng vẫn giữ chặt từ khóa lõi (AND), không bỏ sót nghiên cứu thực nghiệm liên quan.'],
            ['intitle: & - (loại trừ)', 'intitle:"calligraphy" aesthetics -course -buy -shop', 'Đưa chủ đề vào tiêu đề bài viết và loại bỏ hoàn toàn trang quảng cáo khóa học, bán bút mực hoặc nội dung thương mại.'],
          ],
        },
        {
          type: 'text-list',
          title: 'Chiến lược đánh giá, phản biện nguồn & khoảng trống nghiên cứu',
          items: [
            {
              heading: 'Kho dữ liệu & tiêu chí sàng lọc',
              body: 'Tìm trên Google Scholar, UNESCO, PubMed, PLOS, Oxford Academic, Wiley; đối chiếu 5 yếu tố: chuyên môn tác giả, uy tín nhà xuất bản, minh bạch phương pháp kèm DOI/URL, độ cập nhật và mức độ sát câu hỏi nghiên cứu.',
            },
            {
              heading: 'Phân biệt bằng chứng & giá trị văn hóa',
              body: 'Tách rõ nguồn di sản/triết học (UNESCO, Shi 2023) với nghiên cứu thực nghiệm đo chú ý/fMRI (Chan et al. 2017, Chen et al. 2017/2019); không dùng thiết kế cắt ngang để suy diễn nhân quả phổ quát.',
            },
            {
              heading: 'Hướng nghiên cứu tiếp theo',
              body: 'Còn thiếu nghiên cứu trực tiếp về cách sinh viên nước ngoài học tiếng Trung tiếp nhận thư pháp trong lớp học; cần khảo sát đo trước – sau kết hợp phỏng vấn sâu.',
            },
            {
              heading: '2 câu hỏi nghiên cứu trung tâm (Mục I báo cáo gốc)',
              body: '(1) Thư pháp Trung Quốc được lý giải như một thực hành văn hóa, nghệ thuật như thế nào? (2) Bằng chứng khoa học hiện có cho phép kết luận đến đâu về tác động nhận thức (chú ý, trí nhớ, não bộ) của việc luyện viết thư pháp?',
            },
          ],
        },
        {
          type: 'source-cards',
          title: 'Danh mục đầy đủ 11 tài liệu tham khảo (kèm DOI / URL gốc)',
          caption: 'Trích nguyên văn từ Mục VI báo cáo gốc (7 bài báo khoa học, 2 sách chuyên khảo, 2 hồ sơ tổ chức / khái niệm).',
          items: [
            {
              number: '01',
              authors: 'Chan, S.C.C. và cộng sự',
              year: '2017',
              title: 'Chinese Calligraphy Writing for Augmenting Attentional Control and Working Memory of Older Adults at Risk of Mild Cognitive Impairment: A Randomized Controlled Trial',
              sourceType: 'Bài báo khoa học · RCT',
              credibility: 'Rất cao',
              venue: "Journal of Alzheimer's Disease, 58(3)",
              url: 'https://doi.org/10.3233/JAD-170024',
              urlLabel: 'DOI 10.3233/JAD-170024',
            },
            {
              number: '02',
              authors: 'Chen, W. và cộng sự',
              year: '2017',
              title: 'Long-Term Experience of Chinese Calligraphic Handwriting Is Associated with Better Executive Functions and Stronger Resting-State Functional Connectivity in Related Brain Regions',
              sourceType: 'Bài báo khoa học · fMRI',
              credibility: 'Rất cao',
              venue: 'PLOS ONE, 12(1), e0170660',
              url: 'https://doi.org/10.1371/journal.pone.0170660',
              urlLabel: 'DOI 10.1371/journal.pone.0170660',
            },
            {
              number: '03',
              authors: 'Chen, W. và cộng sự',
              year: '2019',
              title: 'Long-term Chinese calligraphic handwriting reshapes the posterior cingulate cortex: A VBM study',
              sourceType: 'Bài báo khoa học · VBM',
              credibility: 'Rất cao',
              venue: 'PLOS ONE, 14(4), e0214917',
              url: 'https://doi.org/10.1371/journal.pone.0214917',
              urlLabel: 'DOI 10.1371/journal.pone.0214917',
            },
            {
              number: '04',
              authors: 'Chiang, Y.',
              year: '1973',
              title: 'Chinese Calligraphy: An Introduction to Its Aesthetic and Technique (3rd revised and enlarged edn.)',
              sourceType: 'Sách chuyên khảo',
              credibility: 'Cao',
              venue: 'Cambridge, MA: Harvard University Press',
              url: 'https://doi.org/10.2307/j.ctvjghxvf',
              urlLabel: 'DOI 10.2307/j.ctvjghxvf',
            },
            {
              number: '05',
              authors: 'He, M. và cộng sự',
              year: '2021',
              title: 'The effect of action observation on aesthetic preference of Chinese calligraphy: An fMRI study',
              sourceType: 'Bài báo khoa học · fMRI',
              credibility: 'Cao',
              venue: 'Brain and Behavior, 11(8), e2265',
              url: 'https://doi.org/10.1002/brb3.2265',
              urlLabel: 'DOI 10.1002/brb3.2265',
            },
            {
              number: '06',
              authors: 'Kao, H.S.R., Xu, M. & Kao, T.T.',
              year: '2021',
              title: 'Calligraphy, Psychology and the Confucian Literati Personality',
              sourceType: 'Bài tổng quan / Khái niệm',
              credibility: 'Cao',
              venue: 'Tạp chí quốc tế về tâm lý & văn hóa',
              url: 'https://doi.org/10.1177/0971333621990449',
              urlLabel: 'DOI 10.1177/0971333621990449',
            },
            {
              number: '07',
              authors: 'Ravasio, M.',
              year: '2026',
              title: 'Calligraphy Between Performance and Process',
              sourceType: 'Bài báo triết học thẩm mỹ',
              credibility: 'Cao',
              venue: 'The Journal of Aesthetics and Art Criticism',
              url: 'https://doi.org/10.1093/jaac/kpag034',
              urlLabel: 'DOI 10.1093/jaac/kpag034',
            },
            {
              number: '08',
              authors: 'Shi, X.',
              year: '2023',
              title: 'An Aesthetics of Chinese Calligraphy',
              sourceType: 'Bài báo khoa học · Triết học',
              credibility: 'Rất cao',
              venue: 'Philosophy Compass',
              url: 'https://doi.org/10.1111/phc3.12912',
              urlLabel: 'DOI 10.1111/phc3.12912',
            },
            {
              number: '09',
              authors: 'UNESCO',
              year: '2009',
              title: 'Chinese calligraphy (Nomination file No. 00216)',
              sourceType: 'Hồ sơ di sản quốc tế',
              credibility: 'Rất cao',
              venue: 'Representative List of the Intangible Cultural Heritage of Humanity (Truy cập: 25/10/2026)',
              url: 'https://ich.unesco.org/en/RL/chinese-calligraphy-00216',
              urlLabel: 'ich.unesco.org (#00216)',
            },
            {
              number: '10',
              authors: 'Xue, L. (ed.)',
              year: '2026',
              title: 'The Evolution of Chinese Calligraphy Throughout History: The Impact of Jinshi, Inscriptions on Ancient Bronzes and Stone Tablets',
              sourceType: 'Sách học thuật',
              credibility: 'Cao',
              venue: 'Singapore: Springer Nature',
              url: 'https://link.springer.com/book/9789819559572',
              urlLabel: 'Springer Nature',
            },
            {
              number: '11',
              authors: 'Visual Informatics',
              year: '2022',
              title: 'Reconfiguration of the brain during aesthetic experience on Chinese calligraphy — Using brain complex networks',
              sourceType: 'Bài báo khoa học',
              credibility: 'Cao',
              venue: 'Visual Informatics, 6(1), pp. 35–46',
              url: 'https://doi.org/10.1016/j.visinf.2022.02.002',
              urlLabel: 'DOI 10.1016/j.visinf.2022.02.002',
            },
          ],
        },
        {
          type: 'text-list',
          title: 'Nhận xét tổng hợp & Kết luận báo cáo (Mục IV–V)',
          caption: 'Đúc kết thận trọng dựa trên 11 nguồn đã kiểm định.',
          items: [
            {
              heading: 'Giá trị di sản & thẩm mỹ đa chiều',
              body: 'Thư pháp Trung Quốc nên được tiếp cận đồng thời như một thực hành thẩm mỹ, một di sản sống (UNESCO 2009) và một hoạt động viết đòi hỏi phối hợp thị giác – vận động.',
            },
            {
              heading: 'Giới hạn bằng chứng thực nghiệm',
              body: 'Các nghiên cứu thần kinh và nhận thức gợi ý mối liên hệ tích cực với chú ý, trí nhớ và hoạt động não bộ, nhưng phần lớn dùng mẫu đặc thù hoặc thiết kế cắt ngang nên chưa đủ kết luận nhân quả phổ quát.',
            },
          ],
        },
      ],
      reportFiles: [],
      evidenceImages: [
        {
          id: 'ev-2-1',
          dataUrl: '/assets/evidence/bt2_p02_table.png',
          caption: 'Trang 2 báo cáo gốc — Danh mục 11 nguồn học thuật và mở đầu bảng đánh giá độ tin cậy.',
          alt: 'Bảng tổng hợp nguồn học thuật trang 2 — Bài 2',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-2-2',
          dataUrl: '/assets/evidence/bt2_p03_eval.png',
          caption: 'Trang 3 báo cáo gốc — Chi tiết ưu điểm, hạn chế của từng nghiên cứu (mục 3–11) và nhận xét tổng hợp.',
          alt: 'Bảng đánh giá chi tiết nguồn học thuật trang 3 — Bài 2',
          isSamplePlaceholder: false,
        },
      ],
      externalLinks: [
        {
          id: 'ln-2-1',
          label: 'Mở file PDF báo cáo gốc (4 trang — Đầy đủ DOI/URL)',
          kind: 'PDF',
          url: '/assets/aistudio/tmps8quo9_bai-tap-2_226152ea.pdf',
        },
        {
          id: 'ln-2-2',
          label: 'Hồ sơ UNESCO No. 00216 — Chinese Calligraphy',
          kind: 'Web',
          url: 'https://ich.unesco.org/en/RL/chinese-calligraphy-00216',
        },
      ],
    },
    {
      id: 'task-3',
      index: 3,
      code: 'BT2 · Mục 3.4',
      chapterTitle: 'Bài 2: Tương tác với AI tạo sinh',
      shortTitle: 'Thiết kế & đánh giá Prompt',
      fullTitle: 'Thiết kế và đánh giá Prompt trong học tập (9 phiên bản thử nghiệm)',
      cartridgeColor: 'coral',
      subtitle: 'Khảo sát 3 mức prompt (Cơ bản / Cải tiến / Nâng cao) trên Gemini với bài báo Pediatrics (2024)',
      completedDate: 'Tháng 11/2026',
      reportLabel: 'Báo cáo thực hành Tuần 5 — Thiết kế & đánh giá Prompt',
      objective:
        'Khảo sát ảnh hưởng của cấu trúc câu lệnh (prompt) đến chất lượng đầu ra của Gemini trên 3 tác vụ học tập: (1) tóm tắt bài báo học thuật, (2) giải thích khái niệm phức tạp “digital detox”, và (3) tạo bộ 10 câu hỏi trắc nghiệm ôn tập.',
      processSummary:
        'Giữ cố định cùng một công cụ (Google Gemini) và cùng một nguồn học thuật: Marciano, L., Jindal, S. & Viswanath, K. (2024), “Digital Detox and Well-Being”, Pediatrics, 154(4), e2024066142. Thử nghiệm đủ 9 prompt theo 3 mức (Cơ bản, Cải tiến, Nâng cao), áp dụng role prompting, phân rã nhiệm vụ, ràng buộc nguồn, ví dụ few-shot và tự rà soát chất lượng.',
      keyTakeaway:
        'Prompt càng xác định rõ mục tiêu, ràng buộc bám nguồn, đối tượng người đọc, định dạng đầu ra và bước tự kiểm tra thì kết quả AI càng cân bằng, chính xác và giảm hẳn xu hướng khái quát hóa quá mức.',
      highlights: [
        {
          type: 'prompt-compare',
          title: 'Đối chiếu Prompt Cơ bản vs Nâng cao (Tác vụ 1: Tóm tắt học thuật)',
          beforeLabel: 'Cơ bản (2.5 / 5)',
          beforePrompt: '“Hãy tóm tắt bài báo Digital Detox and Well-Being bằng tiếng Việt.”',
          beforeOutput:
            'Nêu được ý chung nhưng dễ bỏ sót phạm vi tổng hợp (2 tổng quan + 6 nghiên cứu gốc, 139 bài báo) và thiếu nhấn mạnh giới hạn bằng chứng.',
          afterLabel: 'Nâng cao (4.7 / 5)',
          afterPrompt:
            '“Bạn là trợ lý nghiên cứu học thuật. Thực hiện lần lượt: xác định câu hỏi trung tâm; phân nhóm bằng chứng; đối chiếu kết quả nhất quán và trái chiều; kiểm tra giới hạn suy luận. Xuất bản tóm tắt 180–220 từ theo cấu trúc: Bối cảnh – Phương pháp/phạm vi – Phát hiện – Hàm ý và hạn chế. Không suy diễn ngoài văn bản.”',
          afterOutput:
            'Phân biệt chặt chẽ giữa kết quả tích cực, bằng chứng trái chiều và hạn chế WEIRD; giữ đúng số liệu 6,92 tỷ người dùng smartphone năm 2023 và trích dẫn thận trọng.',
          insight:
            'Ràng buộc nguồn và ví dụ mẫu (few-shot về cách diễn đạt thận trọng) giúp thu hẹp không gian sinh văn bản tùy ý, biến đầu ra từ “định nghĩa chung” thành bản tổng hợp nghiên cứu trung thực.',
        },
        {
          type: 'table',
          title: 'Bảng so sánh điểm định tính 9 phiên bản prompt (thang 1–5)',
          caption: 'Đánh giá dựa trên 5 tiêu chí: đúng nội dung nguồn, đầy đủ, rõ ràng, có cấu trúc và hữu ích cho việc học.',
          headers: ['Tác vụ học tập', 'Cơ bản', 'Cải tiến', 'Nâng cao', 'Khác biệt nổi bật quan sát được'],
          rows: [
            ['1. Tóm tắt bài đọc', '2.5', '4.0', '4.7', 'Bản nâng cao cân bằng giữa kết quả tích cực, trái chiều và giới hạn bằng chứng.'],
            ['2. Giải thích khái niệm', '2.8', '4.2', '4.6', 'Phân biệt rõ giảm thời gian vs kiêng hoàn toàn; lý giải tại sao kết quả chưa đồng nhất.'],
            ['3. Tạo 10 câu hỏi ôn tập', '2.6', '4.3', '4.8', 'Ma trận chuẩn 3 nhận biết – 4 thông hiểu – 3 vận dụng, phương án nhiễu đồng dạng và tự rà soát.'],
          ],
        },
        {
          type: 'table',
          title: 'Phân tích cơ chế hoạt động của AI đằng sau từng kỹ thuật Prompt',
          caption: 'Giải thích vì sao thay đổi cấu trúc câu lệnh lại làm cải thiện rõ rệt điểm định tính từ ~2.6 lên ~4.7 / 5.',
          headers: ['Kỹ thuật Prompt', 'Tác động lên cơ chế sinh văn bản của AI', 'Kết quả thực tế quan sát được'],
          rows: [
            ['Role Prompting (định vai)', 'Kích hoạt vùng xác suất từ vựng & phong cách chuyên môn (trợ lý nghiên cứu / giảng viên / chuyên viên khảo thí).', 'Giọng văn thận trọng hơn, dùng đúng thuật ngữ học thuật thay vì diễn đạt đại chúng.'],
            ['Ràng buộc nguồn (Grounding)', 'Thu hẹp không gian sinh token vào tài liệu PDF được cấp, hạn chế việc “tự điền” bằng trí nhớ huấn luyện gây ảo giác.', 'Giữ chính xác phạm vi 2 tổng quan + 6 nghiên cứu gốc (139 bài) và nêu rõ giới hạn WEIRD.'],
            ['Phân rã bước (Step-by-step)', 'Giảm quá tải chú ý (attention) khi xử lý nhiệm vụ dài bằng cách tách thành từng tiểu bước tuần tự.', 'Đầu ra Tác vụ 2 đi trọn mạch: định nghĩa → ví dụ → cơ chế → tranh luận → vận dụng.'],
            ['Ví dụ mẫu (Few-shot)', 'Cung cấp khuôn mẫu trực tiếp về cấu trúc và sắc thái diễn đạt mong muốn trong ngữ cảnh câu lệnh.', 'AI biết tránh câu tuyệt đối hóa (“chắc chắn tốt”) và viết 4 đáp án A–D đồng dạng độ dài.'],
            ['Tự rà soát (Self-Verification)', 'Buộc mô hình chạy thêm một lượt đối chiếu logic trước khi trả kết quả cuối cùng.', 'Giảm hẳn câu trắc nghiệm mơ hồ, trùng lặp hoặc có nhiều hơn một đáp án đúng.'],
          ],
        },
        {
          type: 'text-list',
          title: '8 nguyên tắc viết prompt hiệu quả rút ra',
          items: [
            { heading: '01–02. Động từ & bối cảnh rõ', body: 'Xác định hành động cụ thể (tóm tắt, so sánh, thiết kế câu hỏi) và nêu rõ đối tượng đọc, mục đích sử dụng.' },
            { heading: '03–04. Ràng buộc nguồn & đầu ra', body: 'Quy định chỉ dùng tài liệu đính kèm, yêu cầu đánh dấu chỗ thiếu thông tin, nêu rõ độ dài, bảng biểu và ngôn ngữ.' },
            { heading: '05–06. Vai trò & phân rã bước', body: 'Chọn vai trò gắn sát mục tiêu (trợ lý nghiên cứu, giảng viên, chuyên viên đánh giá) và chia tác vụ lớn thành từng bước.' },
            { heading: '07–08. Kiểm định chất lượng', body: 'Luôn yêu cầu AI tự rà soát câu trùng/mơ hồ và đối chiếu cuối cùng bằng tài liệu gốc — không coi lời văn trôi chảy là bằng chứng đúng.' },
          ],
        },
        {
          type: 'score-chart',
          title: 'Biểu đồ so sánh điểm định tính 9 phiên bản Prompt (thang 1–5)',
          caption: 'Trực quan hóa mức cải thiện từ Prompt Cơ bản → Cải tiến → Nâng cao qua 3 tác vụ học tập cùng một nguồn bài báo Pediatrics (2024).',
          maxScore: 5,
          seriesLabels: ['Cơ bản', 'Cải tiến', 'Nâng cao'],
          items: [
            {
              label: 'Tác vụ 1 · Tóm tắt học thuật',
              scores: [2.5, 4.0, 4.7],
              note: 'Tăng +2.2 điểm nhờ ràng buộc bám nguồn, vai trò trợ lý nghiên cứu và ví dụ few-shot thận trọng.',
            },
            {
              label: 'Tác vụ 2 · Giải thích khái niệm',
              scores: [2.8, 4.2, 4.6],
              note: 'Tăng +1.8 điểm nhờ phân tầng từ định nghĩa → ví dụ → cơ chế → tranh luận → tình huống vận dụng.',
            },
            {
              label: 'Tác vụ 3 · Tạo 10 câu hỏi ôn tập',
              scores: [2.6, 4.3, 4.8],
              note: 'Tăng +2.2 điểm nhờ ma trận 3–4–3, phương án nhiễu đồng dạng và yêu cầu tự rà soát lỗi.',
            },
          ],
          summaryNote:
            'Điểm trung bình tăng từ 2.63 (Cơ bản) → 4.17 (Cải tiến) → 4.70 (Nâng cao). Đây là đánh giá định tính của lần thử nghiệm trên Gemini, không phải kết luận thống kê.',
        },
        {
          type: 'prompt-matrix',
          title: 'Toàn văn 9 phiên bản Prompt thử nghiệm trên Gemini',
          caption: 'Trích nguyên văn Mục IV & 5.1 từ báo cáo PDF 12 trang. Thầy cô có thể chuyển giữa 3 tác vụ và sao chép từng prompt.',
          groups: [
            {
              id: 't1',
              tabLabel: 'Tác vụ 1: Tóm tắt',
              contextTitle: 'Mục tiêu: Rút ra luận điểm, phạm vi tổng hợp và giới hạn nghiên cứu',
              contextBody: 'Thách thức chính là phân biệt bằng chứng tích cực, tiêu cực và chưa thống nhất; tránh biến mối liên hệ thành quan hệ nhân quả.',
              prompts: [
                {
                  level: 'Cơ bản',
                  score: '2.5 / 5',
                  tone: 'basic',
                  promptText: '“Hãy tóm tắt bài báo Digital Detox and Well-Being bằng tiếng Việt.”',
                  outputExcerpt: '“Digital detox là việc giảm sử dụng thiết bị số để cải thiện sức khỏe tinh thần.” — Đúng hướng chung nhưng thiếu phạm vi tổng hợp (2 tổng quan + 6 nghiên cứu gốc, 139 bài) và hạn chế bằng chứng.',
                },
                {
                  level: 'Cải tiến',
                  score: '4.0 / 5',
                  tone: 'improved',
                  promptText: '“Dựa CHỈ trên bài báo tôi cung cấp, hãy viết bản tóm tắt 180-220 từ bằng tiếng Việt. Trình bày theo 4 mục: (1) mục tiêu/phạm vi bài báo; (2) cách tiếp cận và loại nghiên cứu được tổng hợp; (3) 4 phát hiện chính; (4) kết luận và hạn chế. Giữ chính xác các số liệu quan trọng; phân biệt kết quả đã được ghi nhận với điều chưa có đủ bằng chứng. Không thêm thông tin ngoài nguồn.”',
                  outputExcerpt: 'Bố cục rõ 4 phần, giữ đúng mốc thời gian (xuất bản đến 2023), 139 bài báo tổng hợp và lưu ý hạn chế thiếu đại diện toàn cầu.',
                },
                {
                  level: 'Nâng cao',
                  score: '4.7 / 5',
                  tone: 'advanced',
                  promptText: '“Bạn là trợ lý nghiên cứu học thuật. Hãy đọc bài báo và thực hiện lần lượt: xác định câu hỏi trung tâm; phân nhóm bằng chứng; đối chiếu các kết quả nhất quán và trái chiều; kiểm tra giới hạn suy luận. Sau đó chỉ xuất bản tóm tắt 180-220 từ theo cấu trúc: Bối cảnh - Phương pháp/phạm vi - Phát hiện - Hàm ý và hạn chế. Ví dụ về cách diễn đạt thận trọng: thay vì ‘digital detox chắc chắn cải thiện sức khỏe’, hãy viết ‘một số nghiên cứu ghi nhận lợi ích, nhưng bằng chứng còn không đồng nhất’. Không suy diễn ngoài văn bản; nếu nguồn không nêu, ghi rõ ‘bài báo không cung cấp thông tin này’.”',
                  outputExcerpt: '“Các nghiên cứu gợi ý giảm thời gian sử dụng smartphone/mạng xã hội có thể đem lại lợi ích ở một số khía cạnh, nhưng bằng chứng còn hạn chế và chịu ảnh hưởng của độ tuổi, giới tính, bối cảnh.”',
                  techniqueNote: 'Role prompting + phân rã theo bước + ràng buộc nguồn + few-shot cách diễn đạt thận trọng.',
                },
              ],
            },
            {
              id: 't2',
              tabLabel: 'Tác vụ 2: Giải thích',
              contextTitle: 'Mục tiêu: Giải thích khái niệm phức tạp “digital detox” cho sinh viên năm nhất',
              contextBody: 'Phân biệt rõ giảm thời gian sử dụng với từ bỏ hoàn toàn thiết bị; giữ sắc thái khoa học nhưng dễ tiếp cận.',
              prompts: [
                {
                  level: 'Cơ bản',
                  score: '2.8 / 5',
                  tone: 'basic',
                  promptText: '“Hãy giải thích khái niệm digital detox.”',
                  outputExcerpt: 'Thường dừng ở định nghĩa cơ bản, thiếu ví dụ gần gũi và chưa giải thích vì sao kết quả nghiên cứu chưa đồng nhất.',
                },
                {
                  level: 'Cải tiến',
                  score: '4.2 / 5',
                  tone: 'improved',
                  promptText: '“Giải thích khái niệm digital detox cho sinh viên năm nhất chưa học chuyên sâu về sức khỏe số. Trình bày theo 4 phần: định nghĩa; các hình thức thực hiện; lợi ích tiềm năng; rủi ro/giới hạn. Dùng ngôn ngữ dễ hiểu, có một ví dụ gần gũi trong đời sống sinh viên. Phân biệt giảm thời gian sử dụng với ngừng sử dụng hoàn toàn và dựa trên bài báo được cung cấp.”',
                  outputExcerpt: 'Dễ hiểu, có liên hệ thực tế sinh viên và công cụ hỗ trợ (Screen Time, Digital Wellbeing, Forest).',
                },
                {
                  level: 'Nâng cao',
                  score: '4.6 / 5',
                  tone: 'advanced',
                  promptText: '“Bạn là giảng viên kỹ năng học thuật, đang giải thích một khái niệm liên ngành cho sinh viên năm nhất. Hãy giải thích ‘digital detox’ theo trình tự: (1) định nghĩa ngắn; (2) ví dụ/đối chiếu; (3) cơ chế có thể tạo ra lợi ích; (4) vì sao kết quả nghiên cứu chưa đồng nhất; (5) tình huống vận dụng. Ví dụ định dạng: ‘Khái niệm - Diễn giải - Ví dụ’. Chẳng hạn, ‘giảm dùng’ là giới hạn thời gian mạng xã hội mỗi ngày, còn ‘kiêng hoàn toàn’ là tạm ngừng sử dụng. Kết thúc bằng một câu hỏi kiểm tra hiểu biết và đáp án mẫu. Chỉ khẳng định điều được bài báo hỗ trợ; nêu rõ điểm còn tranh luận.”',
                  outputExcerpt: '“Digital detox không nhất thiết là biến mất hoàn toàn khỏi môi trường số; có thể là chủ động giảm thời gian hoặc hạn chế một nền tảng/tính năng. Bài báo cho thấy giảm mức sử dụng có triển vọng hơn kiêng hoàn toàn, nhưng không có một công thức phù hợp với tất cả.”',
                  techniqueNote: 'Role giảng viên + scaffolding 5 tầng + few-shot định dạng + câu hỏi kiểm tra cuối bài.',
                },
              ],
            },
            {
              id: 't3',
              tabLabel: 'Tác vụ 3: Bộ câu hỏi',
              contextTitle: 'Mục tiêu: Tạo 10 câu hỏi trắc nghiệm ôn tập chuẩn ma trận đọc hiểu',
              contextBody: 'Phân bổ đúng mức độ khó, phương án nhiễu hợp lý, đồng dạng độ dài và có giải thích kèm tự rà soát.',
              prompts: [
                {
                  level: 'Cơ bản',
                  score: '2.6 / 5',
                  tone: 'basic',
                  promptText: '“Tạo 10 câu hỏi trắc nghiệm về digital detox dựa trên bài báo.”',
                  outputExcerpt: 'Tạo đủ 10 câu nhưng thiên về ghi nhớ chi tiết rời rạc, chưa kiểm soát mức độ khó và độ dài đáp án nhiễu.',
                },
                {
                  level: 'Cải tiến',
                  score: '4.3 / 5',
                  tone: 'improved',
                  promptText: '“Dựa trên bài báo Digital Detox and Well-Being, tạo 10 câu hỏi trắc nghiệm tiếng Việt, mỗi câu có 4 lựa chọn A-D và chỉ 1 đáp án đúng. Phân bổ: 4 câu nhận biết, 4 câu thông hiểu, 2 câu vận dụng. Bao quát định nghĩa/vấn đề khái niệm, phát hiện chính, kết quả nghiên cứu trái chiều và hạn chế bằng chứng. Sau mỗi câu, ghi đáp án và giải thích 1-2 câu. Không sử dụng kiến thức ngoài tài liệu; tránh phương án gây tranh cãi.”',
                  outputExcerpt: 'Kiểm soát được số lượng, cấu trúc 3 mức và đính kèm giải thích từng câu từ nội dung nguồn.',
                },
                {
                  level: 'Nâng cao',
                  score: '4.8 / 5',
                  tone: 'advanced',
                  promptText: '“Bạn là chuyên viên thiết kế đánh giá học tập. Hãy tạo 10 câu trắc nghiệm kiểm tra mức độ đọc hiểu bài báo, theo ma trận: 3 nhận biết, 4 thông hiểu, 3 vận dụng. Mỗi câu có 4 phương án đồng dạng về độ dài, một đáp án đúng, ba nhiễu hợp lý nhưng sai theo nội dung nguồn. Có ít nhất 2 câu yêu cầu phân biệt kết quả nghiên cứu khác nhau và 2 câu tình huống vận dụng. Ví dụ về câu hỏi vận dụng: ‘Một sinh viên muốn cải thiện sức khỏe tinh thần bằng cách giảm thời gian dùng điện thoại. Kết luận nào phù hợp nhất với bài báo?’ Đáp án phải phản ánh tính thận trọng của bằng chứng, không tuyệt đối hóa hiệu quả. Xuất bảng gồm: STT | Câu hỏi | A | B | C | D | Đáp án | Giải thích | Mức độ. Cuối cùng tự rà soát để loại câu mơ hồ, trùng lặp hoặc có hơn một đáp án đúng.”',
                  outputExcerpt: 'Xuất đủ bảng chuẩn 9 cột, ma trận 3–4–3 chính xác (Câu 1–3, 4–7, 8–10) kèm mục tự kiểm định 5 tiêu chí chất lượng.',
                  techniqueNote: 'Role chuyên viên khảo thí + ma trận độ khó + ràng buộc phương án đồng dạng + tự kiểm định.',
                },
              ],
            },
          ],
        },
        {
          type: 'table',
          title: 'Trích mẫu bộ 10 câu hỏi từ Prompt Nâng cao (Tác vụ 3)',
          caption: 'Tổng hợp nguyên bản từ Phụ lục trang 9–12 của báo cáo gốc — giữ đúng ma trận 3 Nhận biết · 4 Thông hiểu · 3 Vận dụng.',
          headers: ['Câu', 'Mức độ', 'Nội dung hỏi chính', 'Đáp án đúng', 'Điểm kiểm chứng từ bài báo gốc'],
          rows: [
            ['1', 'Nhận biết', 'Định nghĩa “digital detox” (Radtke & cs.)', 'B', 'Kiêng khem tự nguyện và có chủ ý đối với smartphone / mạng xã hội (hoàn toàn hoặc một phần).'],
            ['2', 'Nhận biết', 'Phạm vi tổng hợp giai đoạn 2013–2023', 'C', '2 tổng quan và 6 nghiên cứu gốc, tổng cộng 139 bài báo.'],
            ['3', 'Nhận biết', 'Quy mô người dùng smartphone toàn cầu (2023)', 'C', 'Khoảng 6,92 tỷ người (tương đương ~86,11% dân số toàn cầu).'],
            ['4', 'Thông hiểu', 'Khác biệt giảm thời gian vs từ bỏ hoàn toàn', 'B', 'Giảm thời gian mạng xã hội/smartphone cho lợi ích ổn định hơn từ bỏ hoàn toàn.'],
            ['5', 'Thông hiểu', 'Tác động phụ có thể xảy ra (Nassen & cs., 2023)', 'B', 'Nhớ kết nối, khó chịu, tăng căng thẳng, cô đơn và nguy cơ tái nghiện cao.'],
            ['6', 'Thông hiểu', 'Phát hiện của Hampton & Shin (2023, Michigan)', 'A', 'Ngắt kết nối do hạn chế Internet tác động tiêu cực đến lòng tự trọng hơn dùng mạng xã hội.'],
            ['7', 'Thông hiểu', 'Hạn chế phương pháp & tính đại diện', 'B', 'Thiếu định nghĩa chuẩn, thiếu đo lường khách quan, đa phần mẫu thuộc nước phương Tây (WEIRD).'],
            ['8', 'Vận dụng', 'Kết luận phù hợp cho sinh viên (Precht & cs., 2023)', 'B', 'Giảm smartphone hoặc kết hợp tăng thể chất thúc đẩy sức khỏe tinh thần tốt hơn chỉ vận động.'],
            ['9', 'Vận dụng', 'Khuyến nghị thận trọng cho nhà trường / chính sách', 'B', 'Bằng chứng còn hạn chế, chưa đồng nhất → cần thêm nghiên cứu chất lượng cao trước khi ban hành.'],
            ['10', 'Vận dụng', 'Khác biệt ngắn hạn và dài hạn', 'B', 'Kiêng hoàn toàn có thể cải thiện tâm trạng tức thời nhưng lâu dài dễ bất lợi & tái nghiện.'],
          ],
        },
      ],
      reportFiles: [],
      evidenceImages: [
        {
          id: 'ev-3-1',
          dataUrl: '/assets/evidence/bt3_p05_task1.png',
          caption: 'Phụ lục Tác vụ 1 — Ảnh chụp đầu ra Gemini qua 3 mức Prompt (Cơ bản / Cải tiến / Nâng cao) khi tóm tắt bài báo.',
          alt: 'Kết quả Gemini Tác vụ 1 — Bài 3',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-3-2',
          dataUrl: '/assets/evidence/bt3_p06_task2.png',
          caption: 'Phụ lục Tác vụ 2 — Ảnh chụp đầu ra Gemini giải thích khái niệm “Digital Detox” ở 3 mức độ chi tiết.',
          alt: 'Kết quả Gemini Tác vụ 2 — Bài 3',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-3-3',
          dataUrl: '/assets/evidence/bt3_p08_task3.png',
          caption: 'Phụ lục Tác vụ 3 — Tạo ma trận 10 câu hỏi trắc nghiệm ôn tập từ Prompt Cải tiến và Nâng cao trên Gemini.',
          alt: 'Kết quả Gemini Tác vụ 3 — Bài 3',
          isSamplePlaceholder: false,
        },
      ],
      externalLinks: [
        {
          id: 'ln-3-1',
          label: 'Mở file PDF báo cáo gốc (12 trang — Đủ 9 prompt & phụ lục)',
          kind: 'PDF',
          url: '/assets/aistudio/tmphroshu_bai3phan4_856c8c66.pdf',
        },
        {
          id: 'ln-3-2',
          label: 'Bài báo nguồn — Digital Detox and Well-Being (DOI)',
          kind: 'Web',
          url: 'https://doi.org/10.1542/peds.2024-066142',
        },
      ],
    },
    {
      id: 'task-4',
      index: 4,
      code: 'BT3 · Mục 4.4',
      chapterTitle: 'Bài 3: Giao tiếp và hợp tác trực tuyến',
      shortTitle: 'Hợp tác trực tuyến nhóm',
      fullTitle: 'Sử dụng công cụ hợp tác trực tuyến — Nhóm 17 (VNU1001 QHF 1)',
      cartridgeColor: 'amber',
      subtitle: 'Thành viên Nhóm 17 thực hiện dự án video “AI soạn bài, AI có dạy được không?”',
      completedDate: '15/11/2026',
      reportLabel: 'Báo cáo cá nhân — Công cụ hợp tác trực tuyến Nhóm 17',
      objective:
        'Thực hành phối hợp nhóm trực tuyến chuyên nghiệp cho dự án giữa kỳ “AI và Công nghệ số trong Ngoại ngữ và Giáo dục” (kịch bản video 6 phút 40 giây, 8 phân cảnh) với vai trò thành viên phối hợp cùng Nhóm 17 (5 thành viên).',
      processSummary:
        'Kết hợp đồng bộ 4 nền tảng: Google Docs (cùng soạn thảo kịch bản, Comment và Suggesting, theo dõi lịch sử chỉnh sửa), Google Drive (cấu trúc lưu trữ tập trung SẢN PHẨM NHÓM_VNU1001QHF1_Nhóm 17 chia hai thư mục NỘI DUNG KỊCH BẢN & THAM KHẢO), Google Meet (họp chuyên sâu, trình chiếu và chốt phương án), và Zalo (bình chọn chủ đề, nhắc hạn, cập nhật tiến độ nhanh).',
      keyTakeaway:
        'Giao tiếp hiệu quả khi làm việc nhóm không nằm ở việc dùng thật nhiều ứng dụng, mà ở quy ước rõ vai trò của từng kênh (Meet chốt ý, Zalo nhắc việc, Docs biên soạn, Drive lưu trữ chuẩn).',
      highlights: [
        {
          type: 'tree',
          title: 'Không gian lưu trữ chung của Nhóm 17 trên Google Drive',
          caption: 'Quy ước đặt tên rõ ràng giúp cả 5 thành viên truy cập đúng bản mới nhất.',
          treeText: `My Drive / SẢN PHẨM NHÓM_VNU1001QHF1_Nhóm 17/
├── NỘI DUNG KỊCH BẢN/
│   ├── BẢN DEMO KỊCH BẢN (V1)
│   ├── KỊCH BẢN VIDEO GIỮA KỲ - NHẬP MÔN CÔNG NGHỆ SỐ.docx
│   ├── PHÂN CÔNG CÔNG VIỆC
│   └── Số liệu
└── THAM KHẢO/
    ├── NGHIÊN CỨU THỰC TẾ/
    ├── NỘI DUNG CHATGPT
    └── Tài liệu, video tham khảo`,
          notes: [
            'Các thành viên góp ý trực tiếp qua chế độ Comment / Suggesting trên Google Docs thay vì sửa đè nội dung của nhau.',
            'Zalo được dùng để bình chọn lĩnh vực nghiên cứu (chọn “Ngoại ngữ và Giáo dục”) và ghim các thông báo quan trọng.',
            'Google Meet ghi nhận phiên họp trình chiếu kịch bản 8 phân cảnh, rà soát phân vai và chốt chỉnh sửa ngay trong buổi họp.',
          ],
        },
        {
          type: 'table',
          title: 'Thách thức phối hợp nhóm & giải pháp đã áp dụng',
          caption: 'Đúc kết thực tế từ quá trình vận hành Nhóm 17.',
          headers: ['Thách thức', 'Phân tích nguyên nhân', 'Giải pháp nhóm áp dụng'],
          rows: [
            ['Phân mảnh thông tin (Meet & Zalo)', 'Nội dung họp khó tra lại; tin nhắn Zalo dễ trôi nhanh khi trao đổi liên tục.', 'Meet để họp chốt phương án; phân công thư ký ghi biên bản rồi tóm tắt ghim lên Zalo kèm nhắc hẹn và @tag.'],
            ['Xung đột khi sửa Google Docs', 'Nhiều người cùng sửa có thể trùng ý, sửa nhầm đoạn hoặc mất nội dung.', 'Phân chia rõ phần phụ trách, ưu tiên Comment & Suggesting và kiểm tra Revision History để khôi phục khi cần.'],
            ['Sắp xếp tệp trên Drive', 'Tư liệu, video và báo cáo nhiều dễ gây nhầm phiên bản cũ.', 'Phân thư mục theo loại (Kịch bản / Tham khảo), đặt tên thống nhất và rà soát dọn tệp thừa định kỳ.'],
          ],
        },
        {
          type: 'steps',
          title: 'Quy trình tối ưu hóa làm việc nhóm 5 thành viên (Nhóm 17)',
          caption: 'Kết hợp đồng bộ các tính năng nâng cao để hạn chế trôi tin nhắn và xung đột nội dung.',
          items: [
            { step: 'Bước 1', title: 'Khảo sát & chốt đề tài nhanh', detail: 'Tạo Bình chọn (Poll) trên nhóm Zalo để cả 5 thành viên biểu quyết lĩnh vực nghiên cứu (“Ngoại ngữ và Giáo dục”).', tool: 'Zalo Poll' },
            { step: 'Bước 2', title: 'Họp phân công & thống nhất ý tưởng', detail: 'Tổ chức Google Meet chia sẻ màn hình (Screen Share) để cùng duyệt kịch bản 8 phân cảnh và chốt đầu việc từng người.', tool: 'Google Meet' },
            { step: 'Bước 3', title: 'Biên soạn song song không đè nội dung', detail: 'Áp dụng chế độ Đề xuất (Suggesting), Bình luận (Comment) gắn tên và kiểm tra Lịch sử phiên bản (Revision History).', tool: 'Google Docs' },
            { step: 'Bước 4', title: 'Lưu trữ & kiểm soát phiên bản', detail: 'Tập trung toàn bộ tư liệu vào 2 thư mục chuẩn NỘI DUNG KỊCH BẢN & THAM KHẢO, đặt tên rõ phiên bản (V1).', tool: 'Google Drive' },
            { step: 'Bước 5', title: 'Chốt tiến độ & chống trôi thông tin', detail: 'Sau mỗi buổi Meet, ghim tóm tắt biên bản lên Zalo kèm nhắc hẹn (Reminder) và @tag thành viên phụ trách.', tool: 'Zalo Pin / @tag' },
          ],
        },
        {
          type: 'table',
          title: 'Phân vai bộ công cụ hợp tác trực tuyến của Nhóm 17',
          caption: 'Trích từ Bảng I.2 báo cáo gốc (6 trang) — mỗi nền tảng đảm nhận một vai trò tách biệt rõ ràng.',
          headers: ['Loại công cụ', 'Nền tảng sử dụng', 'Nhiệm vụ cụ thể trong dự án'],
          rows: [
            ['Soạn thảo cộng tác', 'Google Docs', 'Cùng biên soạn, chỉnh sửa nội dung nghiên cứu & kịch bản video; góp ý bằng Comment/Suggesting và thống nhất trên một tài liệu chung.'],
            ['Lưu trữ & chia sẻ tệp', 'Google Drive', 'Quản lý tập trung tài liệu tham khảo, nội dung báo cáo, hình ảnh và video trong thư mục chuẩn SẢN PHẨM NHÓM_VNU1001QHF1_Nhóm 17.'],
            ['Giao tiếp & họp nhóm', 'Google Meet', 'Họp trực tuyến chuyên sâu về chủ đề AI trong ngoại ngữ & giáo dục, chia sẻ màn hình duyệt kịch bản 8 phân cảnh và chốt phương án.'],
            ['Liên lạc nhanh hằng ngày', 'Zalo', 'Bình chọn lĩnh vực nghiên cứu (chọn “Ngoại ngữ và Giáo dục”), ghim thông báo, nhắc hạn và chia sẻ nhanh đường dẫn tài liệu.'],
          ],
        },
        {
          type: 'text-list',
          title: 'Chi tiết kịch bản dự án video giữa kỳ & kết luận cá nhân',
          caption: 'Tổng hợp từ ảnh chụp thực tế Google Docs / Meet (14–15/11/2026) và Mục IV báo cáo gốc.',
          items: [
            {
              heading: 'Concept chính: “AI soạn bài, AI có dạy được không?”',
              body: 'Hành trình tạo một bài giảng tiếng Việt cho người nước ngoài trong kỷ nguyên AI. Thời lượng dự kiến 6 phút 40 giây (8 phân cảnh), kết hợp 3 công cụ AI trong bối cảnh phòng học và góc học tập.',
            },
            {
              heading: 'Cao trào kịch bản & thông điệp trung tâm',
              body: 'Tình huống bất ngờ khi học viên hỏi: “Tại sao cùng một người, lúc em phải gọi là cô, lúc khác lại có thể gọi là chị?” — nhóm tự đánh giá, điều chỉnh sản phẩm AI để phù hợp thực tế và đặt câu hỏi: AI hỗ trợ giáo viên đến đâu, con người giữ vai trò gì?',
            },
            {
              heading: 'Cấu trúc 8 phân cảnh trên Google Docs',
              body: 'Cảnh 1: Câu hỏi không có trong giáo án → Cảnh 2: Nhiệm vụ bất ngờ → Cảnh 3–5: Ba lần phối hợp trợ lý AI → Cảnh 6: Cao trào trên lớp → Cảnh 7: AI là trợ lý → Cảnh 8: Khi bài học thực sự bắt đầu.',
            },
            {
              heading: 'Kết luận rút ra (Mục IV báo cáo gốc)',
              body: 'Với vai trò thành viên phối hợp cùng Nhóm 17, em nâng cao rõ rệt kỹ năng tìm kiếm thông tin, làm việc nhóm và quản lý tiến độ trực tuyến. AI mở ra nhiều cơ hội đổi mới giáo dục nhưng phải kết hợp chặt chẽ với vai trò dẫn dắt của con người.',
            },
          ],
        },
      ],
      reportFiles: [],
      evidenceImages: [
        {
          id: 'ev-4-1',
          dataUrl: '/assets/evidence/bt4_p02_docs_drive.png',
          caption: 'Ảnh chụp Google Docs (góp ý bằng Comment) và thư mục gốc Nhóm 17 trên Google Drive.',
          alt: 'Google Docs và Google Drive Nhóm 17 — Bài 4',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-4-2',
          dataUrl: '/assets/evidence/bt4_p03_drive_sub.png',
          caption: 'Cấu trúc thư mục con NỘI DUNG KỊCH BẢN và THAM KHẢO được đặt tên chuẩn trên Google Drive.',
          alt: 'Thư mục con trên Google Drive Nhóm 17 — Bài 4',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-4-3',
          dataUrl: '/assets/evidence/bt4_p04_meet_zalo.png',
          caption: 'Phiên họp trực tuyến Google Meet cùng các cuộc bình chọn và trao đổi tiến độ trên nhóm Zalo.',
          alt: 'Họp Google Meet và trao đổi Zalo Nhóm 17 — Bài 4',
          isSamplePlaceholder: false,
        },
      ],
      externalLinks: [
        {
          id: 'ln-4-1',
          label: 'Mở file PDF báo cáo gốc (6 trang — Ảnh chụp nhóm thực tế)',
          kind: 'PDF',
          url: '/assets/aistudio/tmpnea2jc_bai3tuan6_43fa1765.pdf',
        },
      ],
    },
    {
      id: 'task-5',
      index: 5,
      code: 'BT2 · Mục 5.4',
      chapterTitle: 'Bài 2: Ứng dụng AI tạo sinh sáng tạo nội dung',
      shortTitle: 'Sáng tạo nội dung bằng AI',
      fullTitle: 'Sử dụng AI tạo sinh thiết kế bài thuyết trình: Văn hóa & Tiếng Trung',
      cartridgeColor: 'violet',
      subtitle: 'Quy trình đa công cụ: Claude AI + Gemini + DALL-E 3 + Midjourney + Canva AI',
      completedDate: '28/11/2026',
      reportLabel: 'Báo cáo Tuần 6 — AI tạo sinh hỗ trợ sáng tạo nội dung',
      objective:
        'Thiết kế bài thuyết trình 7 slide học thuật với chủ đề “Ứng dụng AI trong việc giảng dạy văn hóa và tiếng Trung Quốc” trình bày trước Hội đồng học thuật và chuyên gia ngôn ngữ, kết hợp ít nhất 3 nhóm công cụ AI tạo sinh.',
      processSummary:
        'So sánh song song Claude AI và Google Gemini qua quy trình prompt 2 bước (dàn ý cơ bản → dàn ý chuyên sâu dạng bảng Markdown 3 cột cho 7 slide, nhấn mạnh độ chính xác ngôn ngữ, kiểm chứng lỗi chiết tự/đa âm, đạo đức và bản quyền). Tạo ảnh minh họa bằng DALL-E 3 và Midjourney cùng một prompt tiếng Anh isometric pastel, chọn Midjourney rồi dàn trang trên Canva AI (Magic Design) và tự biên tập thủ công.',
      keyTakeaway:
        'AI dịch chuyển vai trò người học từ “người thực thi thô” sang “người điều phối và tinh chỉnh” (Director & Refiner) — dành 80% năng lượng cho kiểm duyệt ngôn ngữ, thẩm mỹ và bản sắc cá nhân.',
      highlights: [
        {
          type: 'steps',
          title: 'Quy trình sản xuất bài thuyết trình 7 slide đa công cụ',
          caption: 'Sự phối hợp giữa công cụ AI và can thiệp sáng tạo của con người (Human Intervention).',
          items: [
            { step: 'Bước 1', title: 'Phác thảo dàn ý 2 bước (Text AI)', detail: 'So sánh Claude AI và Gemini từ prompt cơ bản sang nâng cao (bảng 3 cột, 2 Case Study, rủi ro đạo đức & kiểm chứng). Kết hợp khung logic Gemini với từ khóa súc tích của Claude.', tool: 'Claude AI / Gemini' },
            { step: 'Bước 2', title: 'Tạo ảnh minh họa (Image AI)', detail: 'Dùng cùng prompt tiếng Anh phong cách isometric pastel cho học viên Việt Nam học tiếng & văn hóa Trung. Chọn Midjourney do nét nghệ thuật hài hòa hơn DALL-E 3.', tool: 'DALL-E 3 / Midjourney' },
            { step: 'Bước 3', title: 'Dàn trang tự động (Design AI)', detail: 'Đưa dàn ý đã tinh chỉnh và hình ảnh Midjourney vào Canva AI để gợi ý bố cục tông xanh – trắng và cấu trúc 7 slide.', tool: 'Canva AI' },
            { step: 'Bước 4', title: 'Biên tập thủ công (Human-in-the-loop)', detail: 'Tự sửa lỗi font tiếng Việt mất dấu, căn lại tỷ lệ cỡ chữ, chèn chữ Hán hỗ trợ thị giác và hiệu ứng chuyển slide liền mạch.', tool: 'Tác giả kiểm duyệt' },
          ],
        },
        {
          type: 'table',
          title: 'Đối chiếu cấu trúc 7 slide (Claude AI vs Google Gemini)',
          caption: 'Tổng hợp từ bảng Markdown 3 cột ở lần prompt nâng cao trong báo cáo PDF 16 trang.',
          headers: ['Slide', 'Hướng tiếp cận Claude AI', 'Hướng tiếp cận Google Gemini', 'Điểm em tinh chỉnh tích hợp'],
          rows: [
            ['1', 'Đặt vấn đề & định vị tiếp cận', 'Bối cảnh & tính cấp thiết kỷ nguyên số', 'Nhấn mạnh rào cản chữ Hán, thanh điệu & mục tiêu thuyết trình học thuật.'],
            ['2', 'Bản đồ công nghệ AI & năng lực thực tế', 'Cá nhân hóa lộ trình Hán tự – Ngữ pháp', 'Kết hợp phân tích bộ thủ, lỗi ngữ pháp người Việt và ma trận công cụ.'],
            ['3', 'Ứng dụng dạy tiếng (ngữ âm, từ vựng, viết)', 'Đột phá rèn luyện ngữ âm ASR/TTS', 'Gắn ví dụ pitch contour 4 thanh điệu và quy trình AI chấm → giáo viên duyệt.'],
            ['4', 'Ứng dụng trong dạy văn hóa', 'Tái hiện không gian văn hóa đa phương thức', 'Giữ cảnh báo rủi ro AI “bịa” điển tích thành ngữ và so sánh văn hóa Việt – Trung.'],
            ['5', 'Độ chính xác ngôn ngữ & kiểm chứng', 'Hệ sinh thái công cụ & quy trình chuẩn', 'Dùng luồng 4 bước Human-in-the-loop kết hợp từ điển Hán ngữ chuẩn.'],
            ['6', 'Mô hình triển khai & đánh giá hiệu quả', 'Kiểm soát rủi ro ngôn ngữ & đạo đức', 'Tập trung kiểm soát ảo giác, thiên lệch văn hóa và chống đạo văn.'],
            ['7', 'Rủi ro, đạo đức và kiến nghị', 'Lộ trình 3 giai đoạn & kết luận', 'Khép lại bằng lộ trình ngắn – trung – dài hạn và vai trò trung tâm của người thầy.'],
          ],
        },
        {
          type: 'text-list',
          title: 'Prompt tạo ảnh minh họa & phân tích vai trò AI',
          items: [
            {
              heading: 'Prompt tiếng Anh (DALL-E 3 vs Midjourney)',
              body: '“An elegant isometric illustration showing a Vietnamese student using a tablet, an AI algorithm interface overlay displaying a student using AI for studying Chinese Culture and Language, pastel color palette, clean vector style, academic and creative atmosphere.” — Chọn Midjourney nhờ đường nét và sắc thái văn hóa hài hòa hơn.',
            },
            { heading: 'Điểm mạnh của AI', body: 'Tốc độ & quy mô tạo ý tưởng nhanh; gợi mở liên kết mới; tự động hóa các khâu dàn slide, phối màu và tách nền.' },
            { heading: 'Hạn chế & rủi ro', body: 'Thiếu chiều sâu bối cảnh văn hóa (dịch kính ngữ cứng nhắc); rập khuôn thẩm mỹ; có nguy cơ bịa nguồn thành ngữ/chiết tự (Hallucination).' },
            { heading: 'Bản quyền & minh bạch', body: 'Không giấu công cụ AI hỗ trợ; luôn ghi danh mục AI sử dụng ở phụ lục và kiểm chứng trích dẫn trước khi thuyết trình.' },
          ],
        },
        {
          type: 'prompt-matrix',
          title: 'Toàn văn quy trình Prompt 2 bước (Text AI) & Prompt tạo ảnh',
          caption: 'Trích từ Mục 2.1 và 2.2 báo cáo PDF 16 trang (đã chuẩn hóa chính tả tiếng Việt từ bản gốc).',
          groups: [
            {
              id: 'bt5-text',
              tabLabel: 'Text AI (2 bước)',
              contextTitle: 'So sánh song song Claude AI & Google Gemini',
              contextBody: 'Bản cơ bản cho dàn ý rõ nhưng còn chung chung → Bản nâng cao 5 yêu cầu tạo bảng Markdown 3 cột chuyên sâu cho Hội đồng học thuật.',
              prompts: [
                {
                  level: 'Bước 1 · Cơ bản',
                  tone: 'basic',
                  promptText: '“Viết cho tôi một dàn ý 7 phần về chủ đề Ứng dụng AI trong việc giảng dạy văn hóa và tiếng Trung Quốc, ngắn gọn, súc tích, dùng để làm slide.”',
                  outputExcerpt: 'Cả Claude AI và Gemini đều dựng đúng khung 7 phần nhưng nội dung còn chung chung, thiếu giá trị thực tiễn và chiều sâu ngôn ngữ.',
                },
                {
                  level: 'Bước 2 · Nâng cao',
                  tone: 'advanced',
                  promptText: '“Viết cho tôi một dàn ý chi tiết gồm 7 phần (tương đương 7 slides chính) về chủ đề ‘Ứng dụng AI trong việc giảng dạy văn hóa và tiếng Trung Quốc’. Thiết kế cho buổi thuyết trình trước Hội đồng học thuật và các chuyên gia ngôn ngữ. (1) Giữ đúng 7 phần bắt buộc; (2) Bảng Markdown 3 cột (STT, Tên Slide, Nội dung chính); (3) Mỗi phần tối đa 3 gạch đầu dòng ngắn gọn; (4) Có ít nhất 2 Case Study thực tế (phim ảnh/nhạc cổ phong, gốm sứ Cảnh Đức Trấn/ẩm thực) kèm phân tích sai lệch ngữ nghĩa, đạo đức & sở hữu trí tuệ; (5) Ngôn ngữ súc tích, chuyên nghiệp và thuyết phục.”',
                  outputExcerpt: 'Google Gemini thể hiện tư duy logic chặt chẽ và sát đặc thù tiếng Trung hơn. Em chọn khung logic của Gemini kết hợp từ khóa ngắn gọn của Claude AI để hoàn thiện slide.',
                  techniqueNote: 'Ràng buộc đối tượng (Hội đồng học thuật), định dạng bảng 3 cột, Case Study bắt buộc & tiêu chí độ chính xác ngôn ngữ.',
                },
              ],
            },
            {
              id: 'bt5-img',
              tabLabel: 'Image AI (So sánh)',
              contextTitle: 'Cùng một prompt tiếng Anh trên DALL-E 3 và Midjourney',
              contextBody: 'Tạo hình minh họa chủ đạo phong cách isometric pastel cho trang bìa và trang chuyển mục.',
              prompts: [
                {
                  level: 'DALL-E 3',
                  tone: 'improved',
                  promptText: '“An elegant isometric illustration showing a Vietnamese student using a tablet, an AI algorithm interface overlay displaying a student using AI for studying Chinese Culture and Language, pastel color palette, clean vector style, academic and creative atmosphere.”',
                  outputExcerpt: 'Hình ảnh rõ ràng, tuân thủ chi tiết prompt nhưng nét vẽ vector còn hơi thô, mang tính hoạt họa đại chúng và thiếu chiều sâu nghệ thuật học thuật.',
                },
                {
                  level: 'Midjourney (Đã chọn)',
                  tone: 'advanced',
                  promptText: '“An elegant isometric illustration showing a Vietnamese student using a tablet, an AI algorithm interface overlay displaying a student using AI for studying Chinese Culture and Language, pastel color palette, clean vector style, academic and creative atmosphere.”',
                  outputExcerpt: 'Tính thẩm mỹ vượt trội: hòa trộn tinh tế giữa họa tiết hoa văn truyền thống Trung Quốc và áo dài Việt Nam, màu sắc hài hòa đạt chuẩn thiết kế học thuật.',
                  techniqueNote: 'Chọn kết quả Midjourney làm hình chủ đạo đưa vào Canva AI (Magic Design) và tự sửa lỗi font tiếng Việt.',
                },
              ],
            },
          ],
        },
        {
          type: 'text-list',
          title: 'Ví dụ ngôn ngữ đặc thù & công cụ gợi ý trong bảng 7 slide',
          caption: 'Các chi tiết chuyên ngành Ngôn ngữ Trung Quốc nổi bật được Claude AI & Gemini đề xuất ở Bước 2 (trang 4–13 báo cáo gốc).',
          items: [
            {
              heading: '“Bẫy” từ Hán Việt & lỗi ngữ pháp người Việt',
              body: 'Phân biệt nghĩa khác biệt của 工作 / 爱人 / 老婆; xử lý âm khó (zh/ch/sh, j/q/x, ü), biến điệu 一/不 & thanh 3; từ cận nghĩa 看/看见/看到, 会/能/可以, 以后/后来 và trật tự câu chữ 把 (把字句).',
            },
            {
              heading: 'Kiểm soát lỗi chữ Hán & ảo giác văn hóa',
              body: 'Phát hiện sai chữ đa âm (多音字), sai thanh điệu Pinyin, lẫn giản thể – phồn thể, bịa điển tích thành ngữ (成语); luôn đối chiếu với 现代汉语词典 (Hiện đại Hán ngữ từ điển) và ngữ liệu thực BCC, CCL.',
            },
            {
              heading: 'Hệ sinh thái công cụ được gợi ý chuyên biệt',
              body: 'Soạn giáo án: ChatGPT-4o, Claude 3.5 Sonnet, Kimi (tối ưu ngữ liệu tiếng Trung). Phát âm/hội thoại: Talkie, Gliglish, API iFlytek (Keda Xunfei). Slide & đánh giá: Gamma, Midjourney, Quizizz AI, Canva AI.',
            },
            {
              heading: 'Lộ trình triển khai 3 giai đoạn (Slide 7)',
              body: 'Ngắn hạn (1 học kỳ): tập huấn Prompt & ngân hàng câu hỏi phân hóa → Trung hạn (1 năm học): tích hợp AI luyện khẩu ngữ & nhập vai văn hóa → Dài hạn: học liệu số thông minh (Smart Textbooks).',
            },
          ],
        },
      ],
      reportFiles: [],
      evidenceImages: [
        {
          id: 'ev-5-1',
          dataUrl: '/assets/evidence/bt5_p01_claude.png',
          caption: 'Lần thử nghiệm 1 trên Claude AI — Gợi ý dàn ý 7 phần về ứng dụng AI trong giảng dạy tiếng & văn hóa Trung.',
          alt: 'Kết quả dàn ý từ Claude AI — Bài 5',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-5-2',
          dataUrl: '/assets/evidence/bt5_p02_gemini.png',
          caption: 'Lần thử nghiệm 1 trên Google Gemini — Đối chiếu cấu trúc dàn ý song song với Claude AI.',
          alt: 'Kết quả dàn ý từ Google Gemini — Bài 5',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-5-3',
          dataUrl: '/assets/evidence/bt5_p14_canva.png',
          caption: 'Giao diện thiết kế 7 slide hoàn chỉnh trên Canva AI (Magic Design) sau khi tự chỉnh sửa font & bố cục.',
          alt: 'Slide thuyết trình trên Canva AI — Bài 5',
          isSamplePlaceholder: false,
        },
      ],
      externalLinks: [
        {
          id: 'ln-5-1',
          label: 'Mở file PDF báo cáo gốc (16 trang — Đủ bảng 7 slide & Canva)',
          kind: 'PDF',
          url: '/assets/aistudio/tmp3p0ux8_baitaptuan5_0ee4c4a8.pdf',
        },
      ],
    },
    {
      id: 'task-6',
      index: 6,
      code: 'BT4 · Mục 6.4',
      chapterTitle: 'Bài 4: Sử dụng AI có trách nhiệm và đạo đức',
      shortTitle: 'Đạo đức & trách nhiệm AI',
      fullTitle: 'Sử dụng AI có trách nhiệm và đạo đức trong học tập & nghiên cứu',
      cartridgeColor: 'emerald',
      subtitle: 'Phân tích chính sách ĐHQGHN – ULIS, nhật ký 4 bước dùng AI & Infographic nguyên tắc',
      completedDate: 'Tháng 12/2026',
      reportLabel: 'Báo cáo ĐHQGHN – ULIS — Sử dụng AI có trách nhiệm',
      objective:
        'Nghiên cứu chính sách sử dụng AI của ĐHQGHN (học phần VNU1001) và Trường Đại học Ngoại ngữ (ULIS), thực hành nhật ký minh bạch khi dùng AI làm đề cương học thuật, phân tích các thách thức đạo đức và xây dựng bộ 7 nguyên tắc cá nhân kèm Infographic.',
      processSummary:
        'Đối chiếu quy định kiểm soát đạo văn/AI của ĐHQGHN – ULIS với mô hình của Trường ĐH Mở TP.HCM và VinUniversity. Ghi nhật ký 4 bước dùng AI khi xây dựng đề cương tiểu luận “Vai trò của phản hồi sửa lỗi (Corrective Feedback) trong kỹ năng viết học thuật tiếng Anh”. Tuyên bố khai báo minh bạch và thiết kế Infographic “Sử dụng AI có trách nhiệm trong học thuật”.',
      keyTakeaway:
        '“Tư duy trước – AI sau”: học sinh, sinh viên giữ vai trò chủ thể chịu trách nhiệm hoàn toàn với sản phẩm, luôn kiểm chứng nguồn gốc, bảo vệ dữ liệu mật và khai báo minh bạch mọi hỗ trợ từ AI.',
      highlights: [
        {
          type: 'table',
          title: 'Tóm tắt chính sách AI tại ĐHQGHN – ULIS',
          caption: 'So sánh trên 5 trụ cột trọng yếu về liêm chính học thuật.',
          headers: ['Nội dung', 'Quy định & định hướng chính'],
          rows: [
            ['Vai trò của AI', 'Công cụ hỗ trợ tìm hiểu, phác thảo, rà soát kỹ thuật; không thay thế tư duy phản biện của người học.'],
            ['Trường hợp được phép', 'Gợi ý ý tưởng, lập dàn ý, giải thích khái niệm, tóm tắt (có kiểm chứng) và hỗ trợ rà soát ngôn ngữ theo môn học.'],
            ['Tính minh bạch', 'Bắt buộc ghi nhận và khai báo rõ việc sử dụng AI trong bài tập, tiểu luận, báo cáo và khóa luận.'],
            ['Hành vi bị cấm', 'Dùng AI làm thay toàn bộ bài; gian lận thi cử; bịa số liệu/tài liệu tham khảo; che giấu việc dùng AI.'],
            ['Bảo mật dữ liệu', 'Không nạp dữ liệu cá nhân, nghiên cứu chưa công bố, tài liệu nội bộ hoặc đề thi lên AI công cộng.'],
          ],
        },
        {
          type: 'table',
          title: 'Nhật ký 4 bước minh bạch khi dùng AI (tiểu luận Corrective Feedback)',
          caption: 'Trích từ Mục II báo cáo gốc — ghi nhận đầy đủ prompt, đầu ra của AI và phần em tự đánh giá, chỉnh sửa.',
          headers: ['Bước', 'Mục đích prompt', 'Hỗ trợ từ AI', 'Kiểm chứng & đóng góp của em'],
          rows: [
            ['1. Khung ý tưởng', 'Gợi ý 4 nhóm vấn đề chính cho đề cương viết mạch lạc.', 'Gợi ý khái niệm, so sánh trực tiếp/gián tiếp, yếu tố tiếp nhận & áp dụng.', 'Thu hẹp phạm vi về sinh viên năm 2 ngành ngoại ngữ tại ULIS.'],
            ['2. Tổng hợp khái niệm', 'Phân biệt direct, indirect và metalinguistic corrective feedback.', 'Liệt kê ưu/nhược điểm chung theo gạch đầu dòng.', 'Đối chiếu giáo trình học phần, bổ sung ví dụ lỗi mạo từ/giới từ của sinh viên Việt Nam.'],
            ['3. Xây dựng dàn ý', 'Lập dàn ý chi tiết tiểu luận khoảng 2.000 từ.', 'Đề xuất bố cục 5 phần từ cơ sở lý thuyết đến kết luận.', 'Bổ sung liên hệ thực tiễn tiếp nhận phản hồi của sinh viên chuyên ngữ.'],
            ['4. Rà soát diễn đạt', 'Tìm câu dài dòng, lặp từ ở đoạn mở bài.', 'Chỉ ra từ lặp và gợi ý 2 cách viết gọn hơn.', 'Chỉ tiếp thu hướng sắp xếp gọn, tự viết lại hoàn toàn bằng văn phong cá nhân.'],
          ],
        },
        {
          type: 'text-list',
          title: 'Phân tích phản biện 3 thách thức đạo đức & giải pháp',
          items: [
            {
              heading: 'Ranh giới giữa hỗ trợ & gian lận học thuật',
              body: 'Dùng AI gợi ý dàn ý hay rà lỗi là hỗ trợ hợp lý; nhờ AI viết thay hoặc che giấu việc dùng AI là gian lận → Giải pháp: luôn tự phác thảo ý trước và nộp kèm nhật ký prompt.',
            },
            {
              heading: 'Quyền sở hữu trí tuệ & chống bịa nguồn',
              body: 'Đầu ra AI không ghi rõ nguồn gốc tác giả ban đầu và có thể tạo tài liệu tham khảo giả → Giải pháp: truy vết ngược về công trình gốc có DOI và trích dẫn đúng chuẩn học thuật.',
            },
            {
              heading: 'Nguy cơ suy giảm tư duy phản biện',
              body: 'Lạm dụng đáp án dựng sẵn khiến người học mất kỹ năng đọc sâu và viết độc lập → Giải pháp: dành bước phân tích, phản biện và biên tập cuối cùng cho bản thân.',
            },
          ],
        },
        {
          type: 'principles',
          title: 'Bộ 7 nguyên tắc cá nhân khi sử dụng AI trong học tập',
          caption: 'Đúc kết từ chính sách ĐHQGHN – ULIS và nhật ký thực hành 4 bước.',
          items: [
            { number: '01', title: 'Tư duy trước, AI sau', rule: 'Chỉ dùng AI sau khi đã tự xác định mục tiêu và ý tưởng ban đầu; không nhờ AI làm thay bài hoàn chỉnh.', policyLink: 'Liêm chính học thuật ULIS', solution: 'Tự viết dàn ý nháp trước khi dùng prompt gợi mở góc nhìn.' },
            { number: '02', title: 'Luôn kiểm chứng nguồn', rule: 'Kiểm tra lại mọi thông tin, khái niệm, số liệu và trích dẫn từ AI bằng tài liệu học thuật đáng tin cậy.', policyLink: 'Chính sách chống bịa nguồn', solution: 'Đối chiếu với giáo trình, Google Scholar hoặc DOI gốc.' },
            { number: '03', title: 'Không sao chép nguyên văn', rule: 'Không chép thẳng đầu ra AI làm bài nộp mà phải hiểu, chọn lọc và viết lại bằng lập luận cá nhân.', policyLink: 'Quy định xử lý đạo văn ULIS', solution: 'Dùng AI góp ý câu rườm rà, tự diễn đạt lại theo văn phong riêng.' },
            { number: '04', title: 'Khai báo minh bạch', rule: 'Ghi nhận prompt và khai báo rõ mức độ hỗ trợ của AI trong phần phụ lục bài làm hoặc nghiên cứu.', policyLink: 'Minh bạch AI ĐHQGHN', solution: 'Đính kèm bảng nhật ký 4 bước dùng AI và tuyên bố khai báo.' },
            { number: '05', title: 'Tôn trọng quyền sở hữu trí tuệ', rule: 'Không xem AI là nguồn trích dẫn thay thế tác giả gốc; trích dẫn đầy đủ tài liệu học thuật đã dùng.', policyLink: 'Chuẩn mực trích dẫn', solution: 'Truy vết về công trình gốc trước khi đưa vào danh mục tham khảo.' },
            { number: '06', title: 'Bảo mật dữ liệu & riêng tư', rule: 'Không đưa dữ liệu cá nhân, thông tin nhạy cảm, học liệu mật hay dữ liệu chưa công bố lên AI công cộng.', policyLink: 'An toàn thông tin số', solution: 'Ẩn danh dữ liệu mẫu trước khi đưa vào câu lệnh thử nghiệm.' },
            { number: '07', title: 'Giữ năng lực tự chủ', rule: 'Xem AI là công cụ rèn luyện tư duy phản biện và tự học chứ không lệ thuộc vào đáp án có sẵn.', policyLink: 'Mục tiêu học phần VNU1001', solution: 'Dành bước tự phản biện cuối cùng cho bản thân hoặc nhóm.' },
          ],
        },
        {
          type: 'prompt-matrix',
          title: 'Toàn văn 4 câu lệnh Prompt minh bạch đã dùng (tiểu luận Corrective Feedback)',
          caption: 'Trích nguyên văn cột “Prompt sử dụng” từ Bảng II.2 báo cáo gốc (trang 2–3) kèm phần đánh giá & chỉnh sửa của em.',
          groups: [
            {
              id: 'bt6-prompts',
              tabLabel: 'Nhật ký 4 bước',
              contextTitle: 'Chuyên đề tiểu luận: “Vai trò của phản hồi sửa lỗi (Corrective Feedback) trong kỹ năng viết học thuật tiếng Anh”',
              contextBody: 'AI chỉ hỗ trợ gợi mở khung, tổng hợp khái niệm nền và rà soát độ mạch lạc — không viết thay bài làm.',
              prompts: [
                {
                  level: 'Bước 1 · Khung ý tưởng',
                  tone: 'improved',
                  promptText: '“Tôi đang làm đề cương tiểu luận về phản hồi sửa lỗi (Corrective Feedback) trong kỹ năng viết tiếng Anh cho sinh viên đại học. Hãy gợi ý 4 nhóm vấn đề chính để bài viết mạch lạc.”',
                  outputExcerpt: 'AI gợi ý 4 nhóm: (1) Khái niệm & phân loại; (2) So sánh trực tiếp/gián tiếp; (3) Yếu tố ảnh hưởng mức độ tiếp nhận; (4) Gợi ý áp dụng trên lớp. → Em thu hẹp phạm vi về sinh viên năm 2 ngành ngoại ngữ tại ULIS.',
                },
                {
                  level: 'Bước 2 · Khái niệm',
                  tone: 'improved',
                  promptText: '“Giải thích ngắn gọn sự khác biệt giữa direct, indirect và metalinguistic corrective feedback trong dạy viết ngoại ngữ, nêu ưu và nhược điểm từng loại.”',
                  outputExcerpt: 'AI phân biệt 3 loại nhưng thiếu ví dụ lỗi cụ thể của sinh viên Việt Nam. → Em đối chiếu tài liệu học phần, bổ sung lỗi mạo từ, giới từ, liên kết câu và bỏ ý trùng lặp.',
                },
                {
                  level: 'Bước 3 · Dàn ý 2.000 từ',
                  tone: 'advanced',
                  promptText: '“Dựa trên 4 nhóm vấn đề trên, hãy lập dàn ý chi tiết (Mở bài, Thân bài, Kết luận) cho tiểu luận khoảng 2.000 từ.”',
                  outputExcerpt: 'AI đề xuất bố cục 5 phần. → Em bổ sung liên hệ đặc điểm tiếp nhận phản hồi của sinh viên chuyên ngữ tại ULIS để sát thực tế đào tạo.',
                },
                {
                  level: 'Bước 4 · Rà soát diễn đạt',
                  tone: 'advanced',
                  promptText: '“Hãy đọc đoạn mở đầu và nhận xét câu nào dài dòng hoặc lặp từ, đồng thời gợi ý cách viết lại ngắn gọn, học thuật hơn.”',
                  outputExcerpt: 'AI chỉ ra 2 câu lặp từ “hiệu quả” và “người học”. → Em chỉ tiếp thu hướng sắp xếp gọn, tự viết lại bằng từ vựng và văn phong cá nhân.',
                },
              ],
            },
          ],
        },
        {
          type: 'text-list',
          title: 'Đối chiếu chính sách, quy trình kiểm chứng & khai báo AI gốc',
          caption: 'Trích từ Mục I & II.3–II.4 báo cáo gốc ĐHQGHN – ULIS (trang 1–3).',
          items: [
            {
              heading: 'So sánh ĐHQGHN – ULIS với ĐH Mở TP.HCM & VinUniversity',
              body: 'Nếu ĐH Mở TP.HCM tham chiếu chuẩn xuất bản quốc tế (COPE, Scopus, ICMJE) và VinUniversity phân tầng xử lý vi phạm GenAI theo từng bài tập lớn, thì ĐHQGHN – ULIS kết hợp đào tạo nền tảng (VNU1001, 3 tín chỉ từ 2025–2026) với quy định kiểm soát đạo văn (từ 2023) cho từng bậc đào tạo.',
            },
            {
              heading: 'Quy trình 4 bước kiểm chứng sau mỗi lần nhận kết quả AI',
              body: '(1) Đối chiếu với chính sách ĐHQGHN – ULIS, giáo trình và tài liệu gốc; (2) Loại bỏ thông tin chưa có nguồn kiểm chứng; (3) Bổ sung ví dụ thực tế & quan điểm cá nhân; (4) Chỉnh sửa diễn đạt bảo đảm văn phong thống nhất và không phụ thuộc AI.',
            },
            {
              heading: 'Tuyên bố khai báo sử dụng AI (trích Mục II.4)',
              body: '“Trong quá trình thực hiện nhiệm vụ học tập này, người viết có sử dụng công cụ trí tuệ nhân tạo tạo sinh (mô hình ngôn ngữ lớn dạng hội thoại) để gợi ý khung cấu trúc tham khảo, tóm tắt sơ bộ khái niệm và góp ý rà soát độ mạch lạc của diễn đạt ở bản nháp. Mọi nội dung đưa vào bài hoàn chỉnh đều đã được người viết kiểm chứng, chỉnh sửa và chịu trách nhiệm hoàn toàn.”',
            },
          ],
        },
      ],
      reportFiles: [],
      evidenceImages: [
        {
          id: 'ev-6-1',
          dataUrl: '/assets/evidence/bt6_p02_promptlog.png',
          caption: 'Trang 2 báo cáo gốc — So sánh chính sách ĐHQGHN – ULIS và mở đầu bảng nhật ký minh bạch dùng AI.',
          alt: 'Nhật ký minh bạch sử dụng AI trang 2 — Bài 6',
          isSamplePlaceholder: false,
        },
        {
          id: 'ev-6-2',
          dataUrl: '/assets/evidence/bt6_p05_infographic.png',
          caption: 'Infographic “Sử dụng AI có trách nhiệm trong học thuật” chuẩn ĐHQGHN – ULIS trích từ trang 5 báo cáo gốc.',
          alt: 'Infographic Sử dụng AI có trách nhiệm ĐHQGHN - ULIS — Bài 6',
          isSamplePlaceholder: false,
        },
      ],
      externalLinks: [
        {
          id: 'ln-6-1',
          label: 'Mở file PDF báo cáo gốc (5 trang — Kèm Infographic ULIS)',
          kind: 'PDF',
          url: '/assets/aistudio/tmpvivwby_bao-cao-su-dung-ai-co-trach-nhiem-dhqghn-ulis-v2_b1221352.pdf',
        },
      ],
    },
    {
      id: 'task-7',
      index: 7,
      code: 'Bổ sung · HSK 3',
      chapterTitle: 'Ứng dụng chuyên ngành Ngôn ngữ Trung Quốc',
      shortTitle: 'Học liệu cá nhân hóa HSK 3',
      fullTitle: 'Phát triển học liệu cá nhân hóa với sự hỗ trợ của AI (HSK 3)',
      cartridgeColor: 'indigo',
      subtitle: 'Chuyên đề Bổ ngữ trạng thái (状态补语 – “得”), thử nghiệm 2 học viên & 6 prompt mẫu',
      completedDate: 'Tháng 12/2026',
      reportLabel: 'Báo cáo học liệu cá nhân hóa HSK 3 — Bổ ngữ trạng thái “得”',
      objective:
        'Thiết kế một gói học liệu tiếng Trung hoàn chỉnh trình độ HSK 3 (CEFR A2–B1) xoay quanh điểm ngữ pháp bổ ngữ trạng thái (状态补语 – “得”), sau đó thử nghiệm thực tế trên 2 học viên để phân tích phản hồi và đề xuất 6 prompt mẫu cho giáo viên ngoại ngữ.',
      processSummary:
        'Dùng prompt tiếng Anh chuyên sâu đóng vai chuyên gia TCSOL tạo: (1) bài đọc ~250 chữ 《一次难忘的中文比赛》 có ít nhất 8 cấu trúc “得”, (2) 3 bài điền từ theo ngữ cảnh và 3 bài sửa lỗi đặc thù của người Việt (quên “得”, sai vị trí “不”, nhầm “的/得”), (3) hoạt động đóng vai nói 5 phút và bài viết 100–120 chữ. Thử nghiệm độc lập trên Học viên A (HSK 3) và Học viên B (chuyển tiếp HSK 2 → 3).',
      keyTakeaway:
        'Hệ thống AI cá nhân hóa hoạt động theo 4 cơ chế (Learner Modeling, IRT/DKT Analytics, Generative Prediction, Adaptive Feedback Loop), giúp học liệu linh hoạt hơn tài liệu tĩnh nhưng vẫn đòi hỏi giáo viên kiểm duyệt Hán tự giản/phồn thể, “的/得/地” và phân bậc Pinyin.',
      highlights: [
        {
          type: 'text-list',
          title: 'Kết quả thử nghiệm độc lập trên 2 học viên',
          items: [
            {
              heading: 'Học viên A (Đạt mục tiêu — trình độ HSK 3)',
              body: 'Các cấu trúc sát thực tế như “鼓掌鼓得手都红了” và “高兴得差点儿跳起来” giúp nhớ rõ vị trí “得”. Hoạt động Role-Play tạo hứng thú luyện nói hơn bài dịch câu rời.',
            },
            {
              heading: 'Học viên B (Quá tải nhẹ — HSK 2 → HSK 3)',
              body: 'Các từ mới như “演讲”, “生动”, “鼓掌”, “发挥” và cấu trúc lặp động từ (V+O+V+得) gây khựng khi làm nhanh → cần bổ sung Pinyin, bảng từ vựng và gợi ý phân bậc (Scaffolding).',
            },
          ],
        },
        {
          type: 'table',
          title: 'So sánh học liệu truyền thống và học liệu do AI tạo ra',
          caption: 'Tổng hợp từ phần nghiên cứu & tài liệu tham khảo (CLEC 2021, HSK 3, Krashen 1985, Swain 1985).',
          headers: ['Tiêu chí', 'Học liệu truyền thống', 'Học liệu do AI tạo ra'],
          rows: [
            ['Tính cập nhật', 'Chu kỳ tái bản lâu; ngữ liệu có thể chậm đổi mới.', 'Cập nhật nhanh, dễ mô phỏng tình huống thực tế và lỗi đặc thù.'],
            ['Độ tương thích', 'Thiết kế chuẩn chung cho số đông người học.', 'Cá nhân hóa theo trình độ, mục tiêu và lỗi chuyển di tiếng mẹ đẻ (L1).'],
            ['Tương tác', 'Tĩnh (Static), hệ thống đáp án cố định.', 'Động (Dynamic), hỗ trợ hội thoại, giải thích lỗi và gợi ý phân bậc.'],
            ['Tính hệ thống', 'Thẩm định nghiêm ngặt qua hội đồng chuyên môn.', 'Cần kiểm duyệt sư phạm (Human-in-the-loop) để tránh lệch chuẩn HSK.'],
          ],
        },
        {
          type: 'reading-artifact',
          title: 'Học liệu HSK 3 gốc đã phát triển: 《一次难忘的中文比赛》',
          caption: 'Toàn bộ gói học liệu tiếng Trung (bài đọc ~250 chữ, từ vựng, sửa lỗi đặc thù người Việt, nói đóng vai & viết) trích nguyên văn từ báo cáo PDF 4 trang.',
          sourcePrompt:
            '“Act as an expert TCSOL material developer. Create a comprehensive learning package for HSK 3 learners on the topic ‘Chinese Speech Contest & Describing Actions’ focusing on the State Complement (状态补语 — ‘得’). Include: 1) A ~250-character Simplified Chinese reading passage naturally using at least 8 state complement structures; 2) 3 vocabulary fill-in-the-blank exercises with contextual clues; 3) 3 error-correction grammar exercises targeting Vietnamese L1 interference (omitting ‘得’, misplacing ‘不’, confusing ‘的’ / ‘得’); 4) A role-play speaking task; 5) A short writing prompt requiring state complements.”',
          passageTitle: '一次难忘的中文比赛',
          highlightToken: '得',
          passageParagraphs: [
            '上个星期，我们学校举行了一次中文演讲比赛。为了这次比赛，小兰每天都起得很早，练习得非常认真。她虽然中文语法学得不错，但是声调总是发得不太准，所以一开始她心里紧张极了。王老师耐心地帮助她，告诉她：“你的汉字写得很漂亮，只要每天大声朗读，口语一定会进步得很快。”',
            '比赛那天，礼堂里坐满了同学。轮到小兰上台时，她深吸了一口气，微笑着开始了演讲。她讲故事讲得生动极了，发音也很清楚。台下的老师和同学都听得非常认真，结束时大家鼓掌鼓得手都红了。王老师笑着问她：“小兰，你觉得今天表现得好不好？”她回答：“我准备得挺充分的，发挥得也比平时好。”最后，小兰获得了第二名。她高兴得差点儿跳起来。',
          ],
          vocabExercise: {
            instruction: 'Điền các từ sau vào chỗ trống dựa trên ngữ cảnh bài đọc:',
            wordBank: ['认真', '紧张', '充分'],
            items: [
              { sentence: '明天就要参加中文演讲比赛了，他心里觉得有点儿________。', answer: '紧张' },
              { sentence: '小明每天复习功课都复习得非常________，所以成绩很好。', answer: '认真' },
              { sentence: '上台之前，她把演讲内容准备得很________，一点儿也不担心。', answer: '充分' },
            ],
          },
          grammarExercise: {
            instruction: 'Tìm và sửa lỗi sai thường gặp của người Việt trong các câu có bổ ngữ trạng thái “得”:',
            items: [
              {
                sentence: '他每天都写汉字很漂亮。',
                correction: '他每天写汉字都写得很漂亮。（hoặc: 他每天汉字写得很漂亮。）',
                reason: 'Lỗi người Việt hay quên chữ “得” và không lặp lại động từ (V + O + V + 得) hoặc chưa đưa tân ngữ lên trước.',
              },
              {
                sentence: '我昨天晚上不睡得好。',
                correction: '我昨天晚上睡得不好。',
                reason: 'Lỗi đặt sai vị trí “不” — dạng phủ định của bổ ngữ trạng thái phải đặt “不” sau “得” (V + 得 + 不 + Tính từ).',
              },
              {
                sentence: '她唱中文歌唱的非常好听。',
                correction: '她唱中文歌唱得非常好听。',
                reason: 'Lỗi nhầm “的” (định ngữ) với “得” (bổ ngữ trạng thái sau động từ).',
              },
            ],
          },
          speakingTask: {
            title: 'Hoạt động luyện nói: Role-Play (The Chinese Speech Feedback)',
            context: 'Student A (Thí sinh) vừa hoàn thành bài thuyết trình tiếng Trung và còn hơi căng thẳng. Student B (Giám khảo / Giáo viên) động viên nhưng cần góp ý lỗi thanh điệu.',
            task: 'Thảo luận trong 5 phút và bắt buộc sử dụng các khung câu bổ ngữ trạng thái “得” sau:',
            frames: [
              { role: 'Student A', frame: '“我觉得自己准备得……，不过声调发得……”' },
              { role: 'Student B', frame: '“你比上次进步得……，你觉得今天表现得好不好？”' },
            ],
          },
          writingTask: {
            title: 'Hoạt động luyện viết: Short Narrative Essay (100–120 chữ Hán)',
            prompt: 'Viết đoạn văn ngắn (100–120 chữ Hán) kể về một lần học hoặc thi tiếng Trung đáng nhớ; bắt buộc dùng ít nhất 4 câu có bổ ngữ trạng thái (gồm tối thiểu 1 câu lặp động từ / đưa tân ngữ lên trước và 1 câu phủ định với 不).',
          },
        },
        {
          type: 'text-list',
          title: 'Bộ 6 Prompt mẫu dành cho giáo viên ngoại ngữ (Mục II.2)',
          caption: 'Áp dụng công thức Role + Context + Task + Constraint trích nguyên văn từ trang 3 báo cáo gốc.',
          items: [
            {
              heading: '01. Tạo bài đọc phân hóa (Differentiated Reading)',
              body: '“Rewrite this HSK 3 reading text (using ‘得’ complements) into an HSK 2–3 bridge version (~180 characters) with Pinyin and Vietnamese glossary for new words.”',
            },
            {
              heading: '02. Từ vựng dựa trên ngữ cảnh',
              body: '“Extract 5 target words from the Chinese text and create context-clue fill-in-the-blank items without direct translations; append answer key with Vietnamese notes.”',
            },
            {
              heading: '03. Ngữ pháp sửa lỗi phổ biến',
              body: '“Create 5 error-correction sentences on ‘得’ complements targeting omitted ‘得’, ‘不’ placement, and ‘的/得’ confusion, with Vietnamese explanations.”',
            },
            {
              heading: '04. Hoạt động nói tương tác cao (Role-Play)',
              body: '“Design a 5-minute role-play for 2 HSK 3 learners with conflicting goals and 2 mandatory ‘得’ sentence frames per role.”',
            },
            {
              heading: '05. Tiêu chí chấm & phản hồi bài viết (Rubric)',
              body: '“Generate a 3-criterion grading rubric (grammar accuracy, length/task, naturalness) for a 100–120 character HSK 3 essay plus sample Vietnamese feedback.”',
            },
            {
              heading: '06. Kiểm duyệt ảo giác & chuẩn hóa HSK',
              body: '“Audit the generated Chinese material for Hanzi consistency, ‘的/得/地’ accuracy, and HSK 3 vocabulary alignment; output a revision table.”',
            },
          ],
        },
        {
          type: 'text-list',
          title: '4 cơ chế AI thích ứng & 4 yếu tố rủi ro cần kiểm soát (Mục III)',
          caption: 'Cơ sở lý thuyết đằng sau hệ thống học liệu cá nhân hóa dựa trên Mô hình Ngôn ngữ Lớn (LLM).',
          items: [
            {
              heading: 'Cơ chế 1–2: Learner Modeling & IRT/DKT Analytics',
              body: 'Thu thập trình độ mục tiêu (HSK 3), lỗi sai lặp lại để dựng hồ sơ năng lực động; sau đó chẩn đoán lỗ hổng ngữ pháp/từ vựng và ước lượng độ khó theo vùng phát triển gần (ZPD / i+1).',
            },
            {
              heading: 'Cơ chế 3–4: Generative Prediction & Adaptive Feedback Loop',
              body: 'Dùng kiến trúc Transformer và Attention để điều chỉnh độ phức tạp Hán tự, cú pháp; đồng thời đánh giá sản phẩm đầu ra (nói/viết) và cập nhật bài tập phân hóa theo thời gian thực.',
            },
            {
              heading: 'Kiểm soát ảo giác & thiên kiến văn hóa',
              body: 'Phải kiểm chứng Hán tự giản thể/phồn thể, phân biệt “的 / 得 / 地”, quy tắc lặp động từ và tránh văn phong dịch sát tiếng Anh để phù hợp người học Việt Nam.',
            },
            {
              heading: 'Chống cùn mòn tư duy & bảo vệ dữ liệu',
              body: 'Hạn chế phụ thuộc đáp án mẫu (Cognitive Laziness) bằng cách để người học tự sửa lỗi và phản hồi chéo; luôn ẩn danh dữ liệu thử nghiệm học viên và trích dẫn đầy đủ nguồn tham khảo.',
            },
          ],
        },
        {
          type: 'source-cards',
          title: 'Danh mục tài liệu tham khảo học thuật (4 nguồn)',
          caption: 'Trích nguyên văn từ Mục IV báo cáo gốc HSK 3.',
          items: [
            {
              number: '01',
              authors: 'Center for Language Education and Cooperation (CLEC)',
              year: '2021',
              title: 'Chinese Proficiency Grading Standards for International Chinese Language Education (《国际中文教育中文水平等级标准》)',
              sourceType: 'Chuẩn năng lực HSK',
              credibility: 'Rất cao',
            },
            {
              number: '02',
              authors: 'Jiang, L. P. (Chief Ed.)',
              year: '2014',
              title: 'HSK Standard Course 3 (《HSK 标准教程 3》)',
              sourceType: 'Giáo trình chuẩn',
              credibility: 'Rất cao',
              venue: 'Beijing Language and Culture University Press',
            },
            {
              number: '03',
              authors: 'Krashen, S. D.',
              year: '1985',
              title: 'The Input Hypothesis: Issues and Implications',
              sourceType: 'Sách lý thuyết thụ đắc',
              credibility: 'Cao',
              venue: 'Longman',
            },
            {
              number: '04',
              authors: 'Swain, M.',
              year: '1985',
              title: 'Communicative competence: Some roles of comprehensible input and comprehensible output in its development',
              sourceType: 'Nghiên cứu ngôn ngữ ứng dụng',
              credibility: 'Cao',
              venue: 'Newbury House',
            },
          ],
        },
      ],
      reportFiles: [],
      evidenceImages: [
        {
          id: 'ev-7-1',
          dataUrl: '/assets/evidence/bt7_p01_hsk3.png',
          caption: 'Trang 1 báo cáo gốc — Prompt TCSOL và bài đọc hiểu tiếng Trung HSK 3 《一次难忘的中文比赛》.',
          alt: 'Bài đọc hiểu tiếng Trung HSK 3 — Bài 7',
          isSamplePlaceholder: false,
        },
      ],
      externalLinks: [
        {
          id: 'ln-7-1',
          label: 'Mở file PDF báo cáo gốc (4 trang — Bài đọc HSK 3 & 6 prompt mẫu)',
          kind: 'PDF',
          url: '/assets/aistudio/tmpyrdxig_bao_cao_hoc_lieu_ca_nhan_hoa_ai_hsk3_v3_mono_01b9921a.pdf',
        },
      ],
    },
  ],
  reflection: {
    heroTitle: 'Từ làm quen công cụ số đến làm chủ AI trong học tập Ngôn ngữ Trung Quốc',
    experience:
      'Qua học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo (VNU1001) tại Trường Đại học Ngoại ngữ – ĐHQGHN, em không chỉ học cách sử dụng từng công cụ riêng lẻ mà đã kết nối trọn vẹn 7 sản phẩm thực tế: quản lý dữ liệu máy tính, tra cứu học thuật về thư pháp Trung Quốc, thiết kế 9 phiên bản prompt, phối hợp trực tuyến cùng Nhóm 17, sáng tạo bài thuyết trình đa công cụ, xây dựng quy tắc đạo đức AI và phát triển học liệu HSK 3 cá nhân hóa.',
    skillsLearned: [
      { chapter: 'BT1 · Mục 1.4', skill: 'Quản lý tệp & thư mục', application: 'Thực hành 12 thao tác File Explorer có ghi hình Steps Recorder trên ổ dữ liệu riêng D:.' },
      { chapter: 'BT2 · Mục 2.4', skill: 'Khai thác nguồn học thuật', application: 'Sàng lọc 11 tài liệu (DOI/UNESCO) và đánh giá điểm mạnh – hạn chế về thư pháp Trung Quốc.' },
      { chapter: 'BT2 · Mục 3.4', skill: 'Kỹ thuật viết Prompt', application: 'Thiết kế 9 prompt theo 3 mức với vai trò, ràng buộc nguồn và ma trận câu hỏi ôn tập.' },
      { chapter: 'BT3 · Mục 4.4', skill: 'Hợp tác nhóm trực tuyến', application: 'Cùng Nhóm 17 phối hợp Google Docs, Drive, Meet và Zalo hoàn thiện kịch bản video 6p40s.' },
      { chapter: 'BT2 · Mục 5.4', skill: 'Sáng tạo nội dung đa công cụ', application: 'Phối hợp Claude, Gemini, DALL-E 3, Midjourney và Canva AI cho 7 slide học thuật.' },
      { chapter: 'BT4 · Mục 6.4', skill: 'Đạo đức & trách nhiệm AI', application: 'Tuân thủ chính sách ĐHQGHN – ULIS với bộ 7 nguyên tắc và khai báo minh bạch.' },
      { chapter: 'HSK 3 · Bổ sung', skill: 'Thiết kế học liệu chuyên ngành', application: 'Ứng dụng AI tạo bài đọc & bài tập bổ ngữ “得” có thử nghiệm thực tế và kiểm duyệt sư phạm.' },
    ],
    proudestMoment:
      'Điều em tâm đắc nhất là quá trình kết hợp trực tiếp học phần VNU1001 vào chuyên ngành Ngôn ngữ & Văn hóa Trung Quốc: từ bài nghiên cứu 11 nguồn về thư pháp, bài thuyết trình ứng dụng AI trong giảng dạy tiếng Trung đến bộ học liệu HSK 3 được em thử nghiệm thật trên hai học viên.',
    challenges:
      'Thách thức lớn nhất đối với em là tránh phụ thuộc vào các câu trả lời trôi chảy nhưng thiếu kiểm chứng từ AI (như lỗi chiết tự chữ Hán, nhầm “的/得/地” hay thiếu trích dẫn nguồn), đồng thời giữ cho thông tin nhóm không bị trôi giữa Google Meet và Zalo.',
    growthAnalysis:
      'Em đã dịch chuyển rõ rệt từ thói quen dùng công cụ rời rạc, đặt câu hỏi chung chung sang tư duy “Director & Refiner” (tư duy trước – AI sau): biết đặt ràng buộc chặt chẽ, kiểm chứng bằng nguồn gốc và chịu trách nhiệm hoàn toàn với sản phẩm cuối cùng.',
    futurePlan: [
      'Em sẽ tiếp tục chuẩn hóa hệ thống lưu trữ học liệu tiếng Trung theo từng học kỳ và từng cấp độ HSK.',
      'Em dự định mở rộng bộ prompt mẫu kiểm duyệt ngữ pháp tiếng Trung và hỗ trợ biên – phiên dịch có kiểm soát.',
      'Em cam kết giữ vững nguyên tắc khai báo minh bạch và bảo mật dữ liệu trong mọi đồ án, tiểu luận và khóa luận tại ULIS.',
    ],
  },
};
