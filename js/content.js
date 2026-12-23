/* Site copy (vi/en), legal text and the public tournament list. */
const COPY = {
 "vi": {
  "nav": {
   "login": "Đăng nhập",
   "howItWorks": "Cách hoạt động",
   "judges": "Giám khảo",
   "coreTeam": "Đội ngũ",
   "tournaments": "Giải đấu"
  },
  "footer": {
   "privacy": "Bảo mật",
   "terms": "Điều khoản sử dụng",
   "legalNavigation": "Thông tin pháp lý",
   "contact": {
    "title": "Debatium - Nền tảng kết nối ghép cặp spar và tìm giám khảo dễ dàng.",
    "phoneLabel": "SĐT",
    "phoneNote": "Ms. Ngoc - Founder",
    "emailLabel": "Email",
    "facebookLabel": "Facebook",
    "aria": "Thông tin liên hệ"
   }
  },
  "home": {
   "tabs": {
    "findSpars": "Khám phá Spar",
    "upcoming": "Sắp tới",
    "history": "Lịch sử"
   },
   "toolbar": {
    "hostSpar": "Tạo phòng đấu",
    "searchPlaceholder": "Tìm trận phù hợp"
   },
   "filters": {
    "title": "Bộ lọc",
    "clearAll": "Xoá tất cả",
    "format": "Luật đấu",
    "judgeLevel": "Cấp độ giám khảo",
    "judgeType": "Loại giám khảo",
    "otherFormats": "Khác",
    "judgeTypeLabels": {
     "free": "Giám khảo miễn phí",
     "paid": "Giám khảo trả phí"
    },
    "status": "Trạng thái",
    "language": "Ngôn ngữ",
    "judgeLevelLabels": {
     "Novice": "Mới",
     "Intermediate": "Trung cấp",
     "Advanced": "Cao cấp",
     "Expert": "Chuyên gia"
    },
    "statusLabels": {
     "Live Debates": "Đang diễn ra",
     "Seeking Debaters": "Đang tìm tranh biện viên",
     "Seeking Judges": "Đang tìm giám khảo",
     "Full Participants": "Đủ tranh biện viên"
    },
    "languageLabels": {
     "eng": "Tiếng Anh",
     "vie": "Tiếng Việt"
    },
    "showResults": "Xem kết quả"
   },
   "quickSpar": {
    "title": "Quick spar",
    "role": "Vai trò",
    "debater": "Debater",
    "judge": "Judge",
    "time": "Thời gian",
    "tonight": "Tối nay",
    "weekend": "Cuối tuần",
    "chooseTime": "Chọn ngày",
    "date": "Ngày đấu",
    "communityJudge": "Community Judge",
    "debatiumJudge": "Debatium Judge"
   },
   "promos": {
    "teamAssembled": "TEAM ASSEMBLED",
    "teamDescription": "Xem lịch trống của giám khảo và đặt lịch đấu ngay!",
    "calendar": "View Calendar & Book",
    "motionDiscussion": "Motion discussion"
   },
   "empty": {
    "loading": "Đang tải...",
    "noMatches": "Chưa có Spar bây giờ. Bạn chờ một chút rồi quay lại sau nhé!",
    "clearFilters": "Xoá bộ lọc"
   },
   "pagination": {
    "pageOf": "Trang {page} / {total}"
   }
  },
  "spar": {
   "common": {
    "debater": "Tranh biện viên",
    "judge": "Giám khảo",
    "observer": "Quan sát viên",
    "independent": "Độc lập",
    "cancel": "Hủy",
    "saving": "Đang lưu...",
    "processing": "Đang xử lý...",
    "submitting": "Đang gửi...",
    "anyLevel": "Mọi trình độ"
   },
   "card": {
    "yourRole": "VAI TRÒ:",
    "cancelledByHost": "BỊ HỦY BỞI CHỦ PHÒNG",
    "motionTBA": "Kiến nghị chưa được công bố",
    "viewFullBallot": "Xem Ballot",
    "submitBallot": "Nộp Ballot",
    "viewFeedback": "Xem Nhận Xét",
    "rateJudge": "Đánh Giá Giám Khảo",
    "feedbackSubmitted": "Đã Gửi Nhận Xét",
    "judgeRated": "Đã Đánh Giá Giám Khảo",
    "startDebate": "Bắt đầu tranh biện",
    "startEvaluation": "Bắt đầu chấm điểm",
    "endMeetSpar": "Kết thúc trận đấu",
    "endMeetSparConfirmTitle": "Kết thúc trận đấu?",
    "endMeetSparConfirmBody": "Trận đấu sẽ chuyển sang giai đoạn chấm điểm. Bạn có thể quay lại trang trận đấu để nộp ballot sau.",
    "joinGoogleMeet": "Vào Google Meet",
    "meetUnavailable": "Liên kết Google Meet có thể đang được chuẩn bị hoặc tạm thời không khả dụng. Vui lòng thử lại sau.",
    "meetPreparing": "LIÊN KẾT MEET CHƯA KHẢ DỤNG",
    "startingEvaluation": "Đang bắt đầu chấm điểm...",
    "evaluationNotStarted": "Có thể bắt đầu chấm điểm từ giờ bắt đầu trận đấu.",
    "evaluationStartFailed": "Không thể bắt đầu chấm điểm. Vui lòng thử lại.",
    "joinMeetingRoom": "VÀO PHÒNG ĐẤU",
    "requestToJoin": "YÊU CẦU THAM GIA",
    "requestPending": "Đang chờ duyệt",
    "youAreInvited": "BẠN ĐƯỢC MỜI, BẤM VÀO ĐỂ ĐỒNG Ý",
    "acceptInvite": "Chấp nhận",
    "declineInvite": "Từ chối",
    "awaitingPayment": "Chờ thanh toán {amount} coins",
    "confirmed": "Đã xác nhận",
    "stopMatching": "Dừng tìm kiếm",
    "viewFull": "XEM CHI TIẾT",
    "debatersCount": "{n}/{m} tranh biện viên",
    "judgeSlot": "0/1 Giám khảo",
    "judgeInfo": "Giám khảo: {name} ({level})",
    "expectedJudgeLevel": "TRÌNH ĐỘ GIÁM KHẢO: {level}",
    "feedbackLocked": "cui lòng nộp Ballot để xem nhận xét",
    "ballotPending": "Giám khảo chưa nộp Ballot",
    "finalRanking": "XẾP HẠNG CHÍNH THỨC",
    "judgeScore": "ĐIỂM GIÁM KHẢO",
    "ballotSubmitted": "ĐÃ NỘP PHIẾU",
    "editSpar": "Chỉnh sửa Spar",
    "inviteUser": "Mời người dùng",
    "leaveSpar": "Rời Spar",
    "cancelSpar": "Hủy Spar",
    "hoverDebater": "Tranh biện viên",
    "hoverJudge": "Giám khảo",
    "roleDebater": "Tranh biện viên",
    "roleJudge": "Giám khảo",
    "roleHost": "Chủ phòng",
    "roleObserver": "Quan sát viên",
    "observe": "QUAN SÁT",
    "observing": "Đang quan sát",
    "upcomingBadge": "[Trận của bạn]",
    "pastSpar": "Spar đã qua"
   }
  },
  "detail": {
   "back": "Quay lại Trang chủ",
   "sparLaunchingIn": "Spar sẽ bắt đầu sau",
   "inProgress": "Đang diễn ra",
   "dayLabel": "NGÀY",
   "hourLabel": "GIỜ",
   "minLabel": "PHÚT",
   "hookBusyDayCaption": "Nhiều tranh biện viên đang rảnh vào hôm nay, tỉ lệ diễn ra phòng đấu này cao hơn nếu bạn tham gia",
   "hookLevelStatValue": "85%",
   "hookLevelStatCaption": "Tranh biện viên trong phòng cùng trình độ với bạn",
   "hookMascotCaption": "Đấu tập cùng với tranh biện viên cùng trình độ giúp bạn cải thiện rõ rệt hơn",
   "dayAbbreviations": [
    "T2",
    "T3",
    "T4",
    "T5",
    "T6",
    "T7",
    "CN"
   ],
   "motion": "Kiến nghị",
   "motionUndeclared": "Kiến nghị chưa được công bố",
   "dateFieldLabel": "Ngày",
   "format": "Luật đấu",
   "language": "Ngôn ngữ",
   "shareSpar": "Chia sẻ Spar",
   "sparLinkCopied": "Đã sao chép liên kết Spar vào bộ nhớ tạm!",
   "requestToJoin": "Yêu cầu tham gia"
  },
  "auth": {
   "common": {
    "emailLabel": "Email",
    "passwordLabel": "Mật khẩu",
    "emailPlaceholder": "architector@rhetoric.com",
    "passwordPlaceholder": "••••••••",
    "serverError": "Không thể kết nối đến máy chủ. Vui lòng thử lại.",
    "continueToLogin": "Tiếp tục đăng nhập",
    "sessionExpired": "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại."
   },
   "login": {
    "tabLabel": "ĐĂNG NHẬP",
    "emailRequired": "Email là bắt buộc",
    "passwordRequired": "Mật khẩu là bắt buộc",
    "signIn": "Đăng nhập",
    "signInGoogle": "Đăng nhập bằng Google",
    "loginAsGuest": "Tiếp tục với tư cách khách",
    "noAccount": "Chưa có tài khoản?",
    "signUp": "Đăng ký ngay",
    "resendVerification": "Gửi lại email xác nhận",
    "sendingVerification": "Đang gửi email xác nhận…",
    "verificationSent": "Email xác nhận đã được gửi. Vui lòng kiểm tra hộp thư.",
    "couldNotResend": "Không thể gửi lại. Vui lòng thử lại sau ít phút.",
    "forgotPassword": "Quên mật khẩu?"
   },
   "register": {
    "tabLabel": "ĐĂNG KÝ",
    "fullNameLabel": "Họ và tên",
    "usernameLabel": "Tên người dùng",
    "confirmPasswordLabel": "Xác nhận mật khẩu",
    "fullNamePlaceholder": "Nguyen Van A",
    "usernamePlaceholder": "unique_user_123",
    "fullNameRequired": "Họ và tên là bắt buộc",
    "usernameRequired": "Tên người dùng là bắt buộc",
    "emailRequired": "Email là bắt buộc",
    "passwordTooShort": "Mật khẩu phải có ít nhất 8 ký tự",
    "passwordsMismatch": "Mật khẩu không khớp",
    "ethicsRequired": "Bạn phải đồng ý với Điều Khoản Sử Dụng",
    "ethicsCheckbox": "Tôi xác nhận đã đọc, hiểu và đồng ý với ",
    "ethicsCodeLink": "Điều Khoản Sử Dụng.",
    "ethicsCheckboxSuffix": "",
    "createAccount": "Tạo tài khoản",
    "signUpGoogle": "Đăng ký bằng Google",
    "alreadyHaveAccount": "Đã có tài khoản?",
    "logIn": "Đăng nhập",
    "continueGuest": "Tiếp tục với tư cách khách",
    "ethicsHint": "Nhấn vào ô để đọc Điều Khoản Sử Dụng trước khi đồng ý"
   },
   "checkEmail": {
    "heading": "Kiểm tra email của bạn",
    "sentTo": "Chúng tôi đã gửi đường liên kết xác nhận đến",
    "fallbackInbox": "hộp thư của bạn",
    "linkExpiry": "Liên kết hết hạn sau 24 giờ",
    "didNotReceive": "Không nhận được email?",
    "resendLink": "Gửi lại",
    "sending": "Đang gửi...",
    "linkResent": "Đã gửi lại liên kết. Vui lòng kiểm tra hộp thư."
   },
   "forgotPassword": {
    "heading": "Đặt lại mật khẩu",
    "subtitle": "Nhập email của bạn. Nếu tài khoản đủ điều kiện, chúng tôi sẽ gửi liên kết đặt lại mật khẩu.",
    "sendLink": "Gửi liên kết đặt lại",
    "sending": "Đang gửi liên kết…",
    "sentHeading": "Kiểm tra email của bạn",
    "sentSubtitle": "Nếu tài khoản đủ điều kiện tồn tại, liên kết đặt lại mật khẩu sẽ được gửi đến hộp thư của bạn.",
    "backToLogin": "Quay lại đăng nhập",
    "emailRequired": "Vui lòng nhập email của bạn.",
    "couldNotSend": "Không thể gửi liên kết. Vui lòng thử lại sau ít phút."
   },
   "notFound": {
    "heading": "Không tìm thấy trang",
    "subtitle": "Trang bạn đang tìm không tồn tại hoặc đã bị di chuyển. Hãy để chúng tôi đưa bạn trở lại.",
    "goBack": "Quay lại",
    "dashboard": "Bảng điều khiển"
   },
   "ethicsModal": {
    "title": "Bộ Quy Tắc & Điều Khoản",
    "scrollHint": "Vui lòng đọc đến cuối tài liệu để tiếp tục",
    "agree": "Tôi đã đọc và đồng ý",
    "closeAria": "Đóng"
   }
  },
  "booking": {
   "navLabel": "Đặt lịch Spar",
   "pageTitle": "Lịch rảnh & Đặt lịch Giám khảo",
   "pageSubtitle": "Xem lịch rảnh của các giám khảo để đặt lịch hoặc tự đăng ký khung giờ rảnh của bạn.",
   "addAvailability": "Đăng ký lịch rảnh",
   "filterAll": "Tất cả",
   "filterFree": "Miễn phí",
   "filterPaid": "Trả phí",
   "emptySlots": "Chưa có khung giờ rảnh nào phù hợp trong tuần này.",
   "emptyHint": "Hãy thử chuyển tuần hoặc là người đầu tiên đăng ký lịch rảnh.",
   "deleteTitle": "Huỷ khung giờ rảnh?",
   "deleteBody": "Thao tác này xoá toàn bộ lịch rảnh gốc, bao gồm các khoảng còn trống khác. Không thể xoá nếu lịch có buổi đã được đặt.",
   "deleteError": "Không thể xoá lịch rảnh. Lịch có thể đã có buổi được đặt; hãy làm mới và thử lại.",
   "cancel": "Huỷ",
   "delete": "Huỷ khung giờ",
   "bookSuccess": "Đã đặt lịch giám khảo thành công!",
   "createSuccess": "Đã đăng ký khung giờ rảnh thành công!",
   "hourLabel": "Giờ",
   "thisWeek": "Về tuần này",
   "weekLabel": "Tuần: {start} – {end}",
   "bookedBadge": "Đã được đặt",
   "bookedTag": "Đã đặt",
   "bookSlot": "Đặt lịch",
   "bookingDurationHint": "Mỗi buổi spar kéo dài 2 giờ.",
   "bookingTimeError": "Chọn giờ bắt đầu để cả 2 giờ spar nằm trong lịch rảnh.",
   "futureTimeError": "Vui lòng chọn ngày và giờ bắt đầu hợp lệ trong tương lai.",
   "tooShort": "Thời gian còn lại dưới 2 giờ, không thể đặt.",
   "addModalTitle": "Đăng ký lịch rảnh Giám khảo",
   "addModalSubtitle": "Kéo/chọn các khung giờ bạn có thể nhận chấm và chọn hình thức giám khảo.",
   "step1SelectHours": "1. Kéo chuột chọn khung giờ rảnh:",
   "selectedHoursCount": "Đã chọn: {slots} khung giờ ({hours} giờ)",
   "dragHint": "Kéo hoặc click chuột qua các ô để chọn/bỏ chọn khung giờ.",
   "step2JudgeType": "2. Loại hình giám khảo:",
   "freeJudgeTitle": "Giám khảo tự nguyện (Miễn phí)",
   "freeJudgeDesc": "Hỗ trợ cộng đồng debater giao lưu miễn phí.",
   "paidJudgeTitle": "Giám khảo trả phí",
   "paidJudgeDesc": "Phí được tính theo số ghế và ngôn ngữ của spar.",
   "formatLabel": "Định dạng hỗ trợ:",
   "formatAll": "Tất cả format",
   "formatAllWithBp": "Tất cả format (WSDC & BP)",
   "formatWsdc": "WSDC",
   "formatBp": "BP (British Parliamentary)",
   "notesLabel": "Ghi chú (tuỳ chọn):",
   "notesPlaceholder": "VD: Nhận chấm học sinh cấp 3...",
   "cautionTitle": "Lưu ý quan trọng dành cho Giám khảo",
   "cautionBody": "Vui lòng chắc chắn bạn có đủ chuyên môn làm giám khảo và cam kết tham gia đúng giờ theo lịch đã đăng ký để đảm bảo quyền lợi cho các bạn debater.",
   "confirmRegistration": "Xác nhận đăng ký",
   "saving": "Đang lưu…",
   "participantEmailsLabel": "Email mời tranh biện viên (không bắt buộc):",
   "participantEmailsPlaceholder": "Tối đa 20 email, cách nhau bởi dấu phẩy hoặc xuống dòng\nVD: debater1@gmail.com, debater2@gmail.com",
   "openGoogleMeet": "Mở Google Meet",
   "closeDialog": "Đóng"
  },
  "spars": {
   "nav": {
    "signIn": "Đăng nhập",
    "signUp": "Đăng ký"
   },
   "tabs": {
    "findSpars": "Khám phá Spar",
    "upcoming": "Sắp tới",
    "history": "Lịch sử"
   },
   "actions": {
    "hostSpar": "Tạo Spar",
    "searchPlaceholder": "Tìm theo tên...",
    "filter": "Bộ lọc",
    "allFormats": "Tất cả"
   },
   "pagination": {
    "previous": "Trước",
    "next": "Sau"
   },
   "states": {
    "loading": "Đang tải spars...",
    "empty": "Không tìm thấy spar nào."
   }
  },
  "sparnow": {
   "welcome": {
    "greeting": "Chào bạn! Tớ sẽ giúp bạn tìm Spar!"
   },
   "rules": {
    "question": "Lựa chọn luật đấu bạn muốn",
    "options": [
     {
      "value": "WSDC",
      "label": "WSDC"
     },
     {
      "value": "BP",
      "label": "BP"
     }
    ]
   },
   "goal": {
    "question": "Lựa chọn mục tiêu Spar của bạn",
    "options": [
     {
      "value": "compete",
      "label": "Đi giải"
     },
     {
      "value": "improve",
      "label": "Cải thiện kỹ năng"
     }
    ]
   },
   "participation": {
    "question": "Lựa chọn hình thức tham gia",
    "options": [
     {
      "value": "individual",
      "label": "Đăng ký cá nhân"
     },
     {
      "value": "team-need-opponent",
      "label": "Đã có 1 team, cần tìm thêm đội đối thủ"
     },
     {
      "value": "need-judge",
      "label": "Đã đủ các đội đấu, chỉ cần tìm Judge"
     }
    ]
   },
   "schedule": {
    "question": "Đang có Spar cho bạn lúc 20:00 vào các ngày sau",
    "weekdays": [
     "CHỦ NHẬT",
     "THỨ HAI",
     "THỨ BA",
     "THỨ TƯ",
     "THỨ NĂM",
     "THỨ SÁU",
     "THỨ BẢY"
    ]
   },
   "loading": {
    "stages": [
     "Đang tìm cho bạn trận Spar phù hợp",
     "Bạn có biết, Debatium chỉ tốn 5 phút để tìm Spar cho bạn",
     "Nếu cần hỗ trợ, bạn hãy liên lạc qua Facebook"
    ]
   },
   "result": {
    "message": "Đã tìm thấy {count} phòng đấu phù hợp!",
    "cta": "Đăng nhập/Đăng ký để tiếp tục"
   },
   "actions": {
    "continue": "Tiếp tục",
    "skip": "Bỏ qua",
    "return": "Quay lại trang chủ"
   }
  },
  "tournaments": {
   "hero": {
    "title": "Giải đấu",
    "description": "Khám phá giải đấu theo luật, format, ngôn ngữ và thời gian. Tìm nhanh, rồi chuyển sang spar khi bạn sẵn sàng.",
    "practiceCta": "Luyện tập ngay",
    "addTournamentCta": "Thêm giải đấu"
   },
   "filters": {
    "searchPlaceholder": "Tìm giải đấu...",
    "statusAll": "Tất cả trạng thái",
    "statusOptions": {
     "all": "Tất cả trạng thái",
     "upcoming": "Sắp diễn ra",
     "ongoing": "Đang diễn ra",
     "ended": "Đã kết thúc"
    },
    "filterButtonLabel": "Bộ lọc",
    "filterGroups": {
     "rule": "Luật tranh biện",
     "format": "Hình thức",
     "language": "Ngôn ngữ"
    },
    "languageLabels": {
     "Vietnamese": "Tiếng Việt",
     "English": "English"
    }
   },
   "card": {
    "bookCta": "Đặt lịch ngay",
    "noteLabel": "Ghi chú",
    "dateLabel": "Thời gian",
    "statusLabels": {
     "upcoming": "Sắp diễn ra",
     "ongoing": "Đang diễn ra",
     "ended": "Đã kết thúc"
    },
    "empty": {
     "title": "Không tìm thấy giải đấu.",
     "body": "Thử đổi bộ lọc hoặc đăng ký spar để luyện tập trong lúc chờ giải mới.",
     "reset": "Xoá bộ lọc",
     "practice": "Đặt spar"
    }
   },
   "status": {
    "ended": "Đã kết thúc",
    "ongoing": "Đang diễn ra",
    "upcoming": "Sắp diễn ra",
    "noTiming": "Chưa có thông tin",
    "liveNow": "Đang diễn ra",
    "comingSoon": "Sắp có lịch",
    "startsTomorrow": "Bắt đầu vào ngày mai",
    "daysLeft": "Còn {n} ngày",
    "dayOf": "Ngày {d} / {total}",
    "ongoingToday": "Đang diễn ra hôm nay",
    "justEndedToday": "Vừa kết thúc hôm nay",
    "endedYesterday": "Đã kết thúc hôm qua",
    "endedDaysAgo": "Đã kết thúc {n} ngày trước"
   },
   "addTournament": {
    "button": "Add tournament",
    "pill": "Add tournament",
    "title": "Đề xuất thêm giải đấu mới",
    "description": "Dán link tổng quan và thêm note. Phần còn lại có thể điền sau.",
    "overviewLink": "Link tổng quan",
    "overviewPlaceholder": "https://...",
    "note": "Note",
    "notePlaceholder": "Thêm note ngắn cho giải đấu này",
    "cancel": "Cancel",
    "submit": "Đề xuất giải đấu",
    "submitting": "Đang gửi...",
    "success": "Đã gửi draft giải đấu",
    "submitError": "Không thể gửi lúc này. Vui lòng thử lại."
   },
   "experience": {
    "historyTitle": "Tournament History",
    "addButton": "Add Tournament",
    "addEntryTitle": "Add Tournament Entry",
    "empty": "No tournaments added yet."
   }
  },
  "jargon": {
   "title": "Từ điển thuật ngữ",
   "subtitle": "Giải nghĩa nhanh các thuật ngữ trong tranh biện.",
   "switchLanguageAriaLabel": "Switch to English",
   "bookDemo": "Đặt lịch demo",
   "dictionary": [
    {
     "term": "Tập luyện (Sparring)",
     "def": "Buổi đấu tập giữa hai đội. Giống như trong boxing, đây là cách rèn luyện không mang tính cạnh tranh trước khi bước vào một giải đấu thật sự."
    },
    {
     "term": "Motion (Kiến nghị)",
     "def": "Chủ đề cụ thể mà các đội phải tranh luận ủng hộ hoặc phản đối (ví dụ: \"Chúng tôi tin rằng AI sẽ thay thế giáo viên\")."
    },
    {
     "term": "WSDC / BP",
     "def": "Hai bộ luật hoặc thể thức tranh biện phổ biến nhất. WSDC thường dành cho học sinh cấp 3, trong khi BP (British Parliamentary) mô phỏng một nghị viện thật với bốn đội."
    },
    {
     "term": "Tranh biện viên",
     "def": "Những học sinh (thường từ 11–18 tuổi) đang học cách tranh luận, nghiên cứu và tư duy phản biện."
    },
    {
     "term": "Giám khảo",
     "def": "Một người có kinh nghiệm theo dõi buổi tranh biện, quyết định bên nào thuyết phục hơn và đưa ra feedback mang tính giáo dục."
    },
    {
     "term": "Adjudication / OA",
     "def": "Đây là \"kết quả trận đấu.\" Sau buổi tranh biện, giám khảo giải thích lý do tại sao một đội thắng hoặc thua và đưa ra lời khuyên để cải thiện."
    }
   ]
  },
  "legal": "<h1>DEBATIUM</h1>\n<h2>Chính Sách Bảo Mật &amp; Điều Khoản Sử Dụng</h2>\n<h2>Privacy Policy &amp; Terms of Use</h2>\n<hr>\n<h2>1. Giới Thiệu</h2>\n<p>Chào mừng bạn đến với Debatium — nền tảng kết nối tranh biện viên, giám khảo và các trung tâm tranh biện tại Việt Nam. Chúng tôi xây dựng Debatium với mục tiêu giúp cộng đồng tranh biện tiếp cận cơ hội luyện tập, ghép cặp spar và tích lũy kinh nghiệm chấm một cách dễ dàng và minh bạch hơn.</p>\n<p>Chính Sách Bảo Mật và Điều Khoản Sử Dụng này (\"Chính Sách\") áp dụng cho tất cả người dùng truy cập và sử dụng nền tảng Debatium, bao gồm ứng dụng web, API và các dịch vụ liên quan (\"Nền Tảng\"). Bằng việc tạo tài khoản và sử dụng Nền Tảng, bạn đồng ý ràng buộc bởi Chính Sách này.</p>\n<h2>2. Dữ Liệu Chúng Tôi Thu Thập</h2>\n<p>Khi bạn sử dụng Debatium, chúng tôi thu thập các loại dữ liệu sau:</p>\n<h3>2.1. Thông tin tài khoản</h3>\n<ul>\n<li>Họ tên đầy đủ và username (bắt buộc)</li>\n<li>Địa chỉ Gmail dùng để đăng nhập và nhận thông báo</li>\n<li>Ảnh đại diện (nếu bạn chọn tải lên)</li>\n</ul>\n<h3>2.2. Hồ sơ tranh biện (Debater Profile)</h3>\n<ul>\n<li>Lịch sử giải đấu: tên giải, năm tham dự, quy mô, luật đấu (BP/WSDC/AP)</li>\n<li>Breaking Rank và thành tích tại các giải (Quarter Finalist, Semi Finalist, Finalist, Champion, v.v.)</li>\n<li>Lịch rảnh hàng tuần (weekly availability) bạn tự khai báo</li>\n</ul>\n<h3>2.3. Hồ sơ giám khảo (Judge Profile)</h3>\n<ul>\n<li>Số rounds chấm vòng bảng và vòng loại tại từng giải</li>\n<li>Judge Level được tính toán tự động từ kinh nghiệm chấm (Novice / Intermediate / Advanced / Expert)</li>\n<li>Vai trò chấm: Chair hoặc Panelist</li>\n</ul>\n<h3>2.4. Dữ liệu hoạt động trên Nền Tảng</h3>\n<ul>\n<li>Lịch sử spar: đối thủ, kết quả trận, điểm số và feedback từ giám khảo</li>\n<li>Các yêu cầu join spar (Join Requests) bạn đã gửi hoặc nhận</li>\n<li>Lịch sử thông báo (in-app notifications)</li>\n</ul>\n<h3>2.5. Dữ liệu kỹ thuật</h3>\n<ul>\n<li>Địa chỉ IP, loại trình duyệt, thông tin phiên đăng nhập (session)</li>\n<li>Thời gian truy cập và tương tác với các tính năng của Nền Tảng</li>\n</ul>\n<p>Thông tin liên quan đến giao dịch nạp xu có thể được xử lý bởi đối tác thanh toán và lưu trữ để vận hành, đối soát giao dịch.</p>\n<h2>3. Mục Đích Sử Dụng Dữ Liệu</h2>\n<p>Debatium sử dụng dữ liệu của bạn cho các mục đích sau:</p>\n<h3>3.1. Vận hành tính năng cốt lõi</h3>\n<ul>\n<li>Chạy thuật toán Greedy Matching để ghép cặp debater và tìm giám khảo phù hợp</li>\n<li>Tính toán Judge Level tự động dựa trên kinh nghiệm chấm của bạn</li>\n<li>Hiển thị hồ sơ của bạn cho các debater, giám khảo và host trong cộng đồng</li>\n<li>Quản lý lịch spar, phòng chờ (lobby) và trạng thái trận đấu</li>\n</ul>\n<h3>3.2. Thông báo và nhắc nhở</h3>\n<ul>\n<li>Gửi thông báo trong ứng dụng (in-app notifications) về kết quả ghép cặp, yêu cầu join và kết quả chấm điểm</li>\n<li>Gửi email nhắc nhở trước trận đấu (24 giờ và 1 giờ)</li>\n<li>Tạo và chia sẻ Google Meet link cho các trận spar</li>\n</ul>\n<h3>3.3. Cải thiện Nền Tảng</h3>\n<ul>\n<li>Phân tích hành vi người dùng để cải thiện trải nghiệm và tối ưu thuật toán matching</li>\n<li>Phát hiện và xử lý các lỗi kỹ thuật, gian lận hoặc hành vi vi phạm</li>\n</ul>\n<h3>3.4. Tuân thủ pháp lý</h3>\n<ul>\n<li>Đáp ứng các yêu cầu pháp lý, quy định bảo vệ dữ liệu cá nhân theo pháp luật Việt Nam</li>\n</ul>\n<h2>4. Chia Sẻ Dữ Liệu</h2>\n<p>Debatium không bán dữ liệu cá nhân của bạn. Chúng tôi chỉ chia sẻ dữ liệu trong các trường hợp sau:</p>\n<h3>4.1. Chia sẻ trong cộng đồng Debatium</h3>\n<ul>\n<li>Hồ sơ tranh biện và hồ sơ giám khảo của bạn (username, kinh nghiệm, Judge Level) được hiển thị công khai cho các thành viên khác trong Nền Tảng nhằm phục vụ quá trình ghép cặp và duyệt join request</li>\n<li>Điểm số và feedback từ giám khảo chỉ được hiển thị cho debater được chấm, giám khảo và host của trận đấu đó</li>\n</ul>\n<h3>4.2. Nhà cung cấp dịch vụ bên thứ ba</h3>\n<ul>\n<li>Google (Google Meet, Google Calendar API): để tạo link họp tự động cho các trận spar</li>\n<li>Dịch vụ gửi email (SendGrid hoặc AWS SES): để gửi thông báo và nhắc nhở</li>\n<li>Nhà cung cấp hạ tầng đám mây (AWS hoặc DigitalOcean): để lưu trữ và vận hành Nền Tảng</li>\n</ul>\n<p>Tất cả các nhà cung cấp bên thứ ba đều có nghĩa vụ bảo vệ dữ liệu của bạn theo các điều khoản hợp đồng phù hợp với quy định pháp luật.</p>\n<h3>4.3. Yêu cầu pháp lý</h3>\n<ul>\n<li>Chúng tôi có thể tiết lộ dữ liệu khi được yêu cầu bởi cơ quan nhà nước có thẩm quyền theo đúng trình tự pháp lý</li>\n</ul>\n<h2>5. Quyền Của Người Dùng</h2>\n<p>Bạn có các quyền sau đây đối với dữ liệu cá nhân của mình trên Debatium:</p>\n<h3>5.1. Quyền truy cập và xem dữ liệu</h3>\n<p>Bạn có quyền yêu cầu xem dữ liệu cá nhân mà Debatium đang lưu trữ, bao gồm hồ sơ tranh biện, lịch sử spar và điểm số. Vui lòng liên hệ <strong>contact@debatium.org</strong> để yêu cầu hỗ trợ.</p>\n<h3>5.2. Quyền chỉnh sửa và cập nhật</h3>\n<p>Bạn có thể chỉnh sửa thông tin cá nhân, hồ sơ giải đấu và lịch rảnh bất cứ lúc nào thông qua trang Profile. Mọi thay đổi có hiệu lực ngay lập tức và ảnh hưởng đến kết quả matching tiếp theo.</p>\n<h3>5.3. Quyền xóa dữ liệu</h3>\n<p>Bạn có thể yêu cầu xóa tài khoản và toàn bộ dữ liệu cá nhân. Khi xóa tài khoản:</p>\n<ul>\n<li>Hồ sơ của bạn sẽ không còn hiển thị với người dùng khác</li>\n<li>Lịch sử spar và điểm số sẽ được ẩn đi (soft delete trong 30 ngày, sau đó xóa vĩnh viễn)</li>\n<li>Dữ liệu đã được dùng để tính điểm số trong các trận đấu đã hoàn thành sẽ được giữ lại ở dạng ẩn danh để đảm bảo tính toàn vẹn của kết quả</li>\n</ul>\n<h3>5.4. Quyền phản đối và giới hạn xử lý</h3>\n<p>Bạn có thể tắt một số loại thông báo (email, in-app) trong phần Cài Đặt Thông Báo.</p>\n<p><strong>Lưu ý:</strong> tắt thông báo in-app không được hỗ trợ vì đây là thông tin thiết yếu để vận hành Nền Tảng.</p>\n<h3>5.5. Quyền rút lại đồng ý</h3>\n<p>Bạn có thể rút lại sự đồng ý với Chính Sách này bất cứ lúc nào bằng cách xóa tài khoản. Việc rút lại đồng ý không ảnh hưởng đến tính hợp pháp của việc xử lý dữ liệu đã thực hiện trước đó.</p>\n<p>Để thực hiện bất kỳ quyền nào kể trên, vui lòng liên hệ: <strong>contact@debatium.org</strong></p>\n<h2>6. Lưu Trữ và Bảo Mật Dữ Liệu</h2>\n<p>Dữ liệu của bạn được lưu trữ trên hệ thống máy chủ bảo mật với các biện pháp kỹ thuật phù hợp, bao gồm mã hóa HTTPS cho mọi kết nối, hash mật khẩu sử dụng bcrypt, và xác thực người dùng thông qua JWT token.</p>\n<p>Chúng tôi giữ dữ liệu của bạn trong suốt thời gian tài khoản còn hoạt động. Sau khi xóa tài khoản, dữ liệu sẽ được xóa vĩnh viễn trong vòng 30 ngày, trừ trường hợp pháp luật yêu cầu lưu giữ lâu hơn.</p>\n<h2>7. Điều Khoản Sử Dụng</h2>\n<h3>7.1. Điều kiện sử dụng</h3>\n<ul>\n<li>Bạn phải từ 13 tuổi trở lên để sử dụng Debatium</li>\n<li>Bạn chịu trách nhiệm về tính chính xác của thông tin trong hồ sơ của mình</li>\n<li>Mỗi người chỉ được đăng ký một tài khoản</li>\n</ul>\n<h3>7.2. Hành vi bị cấm</h3>\n<ul>\n<li>Giả mạo thông tin giải đấu hoặc thành tích để trục lợi trong quá trình matching</li>\n<li>Sử dụng tài khoản của người khác hoặc chia sẻ thông tin đăng nhập</li>\n<li>Gửi nội dung spam, quấy rối hoặc gây tổn hại cho thành viên khác</li>\n<li>Can thiệp vào hệ thống kỹ thuật của Debatium</li>\n</ul>\n<h3>7.3. Xử lý vi phạm</h3>\n<p>Debatium có quyền khóa hoặc xóa tài khoản vi phạm Điều Khoản Sử Dụng mà không cần thông báo trước trong các trường hợp nghiêm trọng. Đối với các vi phạm nhỏ, chúng tôi sẽ gửi cảnh báo trước.</p>\n<h2>8. Thay Đổi Chính Sách</h2>\n<p>Debatium có thể cập nhật Chính Sách này theo thời gian. Mọi thay đổi quan trọng sẽ được thông báo qua email và thông báo trong ứng dụng ít nhất 7 ngày trước khi có hiệu lực. Việc tiếp tục sử dụng Nền Tảng sau thời điểm đó được coi là bạn đã chấp nhận phiên bản Chính Sách mới.</p>\n<h2>9. Liên Hệ</h2>\n<p>Mọi thắc mắc, khiếu nại hoặc yêu cầu liên quan đến dữ liệu cá nhân, vui lòng liên hệ:</p>\n<ul>\n<li><strong>Email:</strong> contact@debatium.org</li>\n<li><strong>Thời gian phản hồi:</strong> trong vòng 5 ngày làm việc</li>\n</ul>\n<p>Chính Sách này được điều chỉnh bởi pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam. Phiên bản tiếng Việt là phiên bản có giá trị pháp lý.</p>"
 },
 "en": {
  "nav": {
   "login": "Login",
   "howItWorks": "How it works",
   "judges": "Judges",
   "coreTeam": "Core Team",
   "tournaments": "Tournaments"
  },
  "footer": {
   "privacy": "Privacy",
   "terms": "Terms of use",
   "legalNavigation": "Legal information",
   "contact": {
    "title": "Debatium - Easily match with sparring partners and find judges.",
    "phoneLabel": "Tel",
    "phoneNote": "Ms. Ngoc - Founder",
    "emailLabel": "Email",
    "facebookLabel": "Facebook",
    "aria": "Contact information"
   }
  },
  "home": {
   "tabs": {
    "findSpars": "Find Spars",
    "upcoming": "Upcoming",
    "history": "History"
   },
   "toolbar": {
    "hostSpar": "Host a Spar",
    "searchPlaceholder": "Find your next spar"
   },
   "filters": {
    "title": "Filters",
    "clearAll": "Clear All",
    "format": "Format",
    "judgeLevel": "Judge Level",
    "judgeType": "Judge type",
    "otherFormats": "Others",
    "judgeTypeLabels": {
     "free": "Free Judge",
     "paid": "Paid Judge"
    },
    "status": "Status",
    "language": "Language",
    "judgeLevelLabels": {
     "Novice": "Novice",
     "Intermediate": "Intermediate",
     "Advanced": "Advanced",
     "Expert": "Expert"
    },
    "statusLabels": {
     "Live Debates": "Live Debates",
     "Seeking Debaters": "Seeking Debaters",
     "Seeking Judges": "Seeking Judges",
     "Full Participants": "Full Participants"
    },
    "languageLabels": {
     "eng": "English",
     "vie": "Vietnamese"
    },
    "showResults": "Show results"
   },
   "quickSpar": {
    "title": "Quick spar",
    "role": "Role",
    "debater": "Debater",
    "judge": "Judge",
    "time": "Time",
    "tonight": "Tonight",
    "weekend": "Weekend",
    "chooseTime": "Choose your time...",
    "date": "Spar date",
    "communityJudge": "Community Judge",
    "debatiumJudge": "Debatium Judge"
   },
   "promos": {
    "teamAssembled": "TEAM ASSEMBLED",
    "teamDescription": "Check judges' availability and lock in your schedule instantly!",
    "calendar": "View Calendar & Book",
    "motionDiscussion": "Motion discussion"
   },
   "empty": {
    "loading": "Loading...",
    "noMatches": "No matches found",
    "clearFilters": "Clear Filters"
   },
   "pagination": {
    "pageOf": "Page {page} of {total}"
   }
  },
  "spar": {
   "common": {
    "debater": "Debater",
    "judge": "Judge",
    "observer": "Observer",
    "independent": "Independent",
    "cancel": "Cancel",
    "saving": "Saving...",
    "processing": "Processing...",
    "submitting": "Submitting...",
    "anyLevel": "Any level"
   },
   "card": {
    "yourRole": "YOUR ROLE:",
    "cancelledByHost": "CANCELLED BY HOST",
    "motionTBA": "Motion to be announced",
    "viewFullBallot": "View Full Ballot",
    "submitBallot": "Submit Ballot",
    "viewFeedback": "View Feedback",
    "rateJudge": "Rate Judge",
    "feedbackSubmitted": "Feedback Submitted",
    "judgeRated": "Judge Rated",
    "startDebate": "Start Debate",
    "startEvaluation": "Start Evaluation",
    "endMeetSpar": "End spar",
    "endMeetSparConfirmTitle": "End this spar?",
    "endMeetSparConfirmBody": "The spar will move to evaluation. You can return to the spar page to submit the ballot later.",
    "joinGoogleMeet": "Join Google Meet",
    "meetUnavailable": "The Google Meet link may still be preparing or temporarily unavailable. Please try again later.",
    "meetPreparing": "MEET LINK UNAVAILABLE",
    "startingEvaluation": "Starting evaluation...",
    "evaluationNotStarted": "Evaluation can start at the scheduled start time.",
    "evaluationStartFailed": "Could not start evaluation. Please try again.",
    "joinMeetingRoom": "JOIN MEETING ROOM",
    "requestToJoin": "REQUEST TO JOIN",
    "requestPending": "Request Pending",
    "youAreInvited": "YOU'RE INVITED, TAP TO ACCEPT",
    "acceptInvite": "Accept",
    "declineInvite": "Decline",
    "awaitingPayment": "Pay {amount} coins to confirm",
    "confirmed": "Confirmed",
    "stopMatching": "Stop Matching",
    "viewFull": "VIEW FULL",
    "debatersCount": "{n}/{m} debaters",
    "judgeSlot": "0/1 Judge",
    "judgeInfo": "Judge: {name} ({level})",
    "expectedJudgeLevel": "EXPECTED JUDGE LEVEL: {level}",
    "feedbackLocked": "Feedback locked. Submit your ballot to view feedback",
    "ballotPending": "Ballot not yet submitted by judge",
    "finalRanking": "FINAL RANKING",
    "judgeScore": "JUDGE SCORE",
    "ballotSubmitted": "BALLOT SUBMITTED",
    "editSpar": "Edit Spar",
    "inviteUser": "Invite User",
    "leaveSpar": "Leave Spar",
    "cancelSpar": "Cancel Spar",
    "hoverDebater": "Debater",
    "hoverJudge": "Judge",
    "roleDebater": "Debater",
    "roleJudge": "Judge",
    "roleHost": "Host",
    "roleObserver": "Observer",
    "observe": "OBSERVE",
    "observing": "Observing",
    "upcomingBadge": "[Your Spar]",
    "pastSpar": "Past spar"
   }
  },
  "detail": {
   "back": "Back to Dashboard",
   "sparLaunchingIn": "Spar is launching in",
   "inProgress": "In progress",
   "dayLabel": "DAY",
   "hourLabel": "HOUR",
   "minLabel": "MIN",
   "hookBusyDayCaption": "Many debaters are free today — the match rate for this room is higher if you join now",
   "hookLevelStatValue": "85%",
   "hookLevelStatCaption": "Debaters in this room match your skill level",
   "hookMascotCaption": "Sparring with debaters at your level helps you improve noticeably faster",
   "dayAbbreviations": [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun"
   ],
   "motion": "Motion",
   "motionUndeclared": "Undeclared",
   "dateFieldLabel": "Date",
   "format": "format",
   "language": "Language",
   "shareSpar": "Share Spar",
   "sparLinkCopied": "Spar link copied to clipboard!",
   "requestToJoin": "Request to Join"
  },
  "auth": {
   "common": {
    "emailLabel": "Email",
    "passwordLabel": "Password",
    "emailPlaceholder": "architector@rhetoric.com",
    "passwordPlaceholder": "••••••••",
    "serverError": "Cannot connect to server. Please try again.",
    "continueToLogin": "Continue to login",
    "sessionExpired": "Your session has expired. Please log in again."
   },
   "login": {
    "tabLabel": "SIGN IN",
    "emailRequired": "Email is required",
    "passwordRequired": "Password is required",
    "signIn": "Sign In",
    "signInGoogle": "Sign in by Google",
    "loginAsGuest": "Login as guest",
    "noAccount": "Don't have an account?",
    "signUp": "Sign up",
    "resendVerification": "Resend verification email",
    "sendingVerification": "Sending verification email…",
    "verificationSent": "Verification email sent. Please check your inbox.",
    "couldNotResend": "Could not resend. Please try again in a moment.",
    "forgotPassword": "Forgot password?"
   },
   "register": {
    "tabLabel": "REGISTER",
    "fullNameLabel": "Full Name",
    "usernameLabel": "Username",
    "confirmPasswordLabel": "Confirm Password",
    "fullNamePlaceholder": "Nguyen Van A",
    "usernamePlaceholder": "unique_user_123",
    "fullNameRequired": "Full name is required",
    "usernameRequired": "Username is required",
    "emailRequired": "Email is required",
    "passwordTooShort": "Password must be at least 8 characters",
    "passwordsMismatch": "Passwords do not match",
    "ethicsRequired": "You must agree to the Terms of Use",
    "ethicsCheckbox": "I acknowledge that I have read, understand, and agree to the ",
    "ethicsCodeLink": "Terms of Use.",
    "ethicsCheckboxSuffix": "",
    "createAccount": "Create Account",
    "signUpGoogle": "Sign up by Google",
    "alreadyHaveAccount": "Already have an account?",
    "logIn": "Log in",
    "continueGuest": "Continue as guest",
    "ethicsHint": "Tap the box to read the Terms of Use first"
   },
   "checkEmail": {
    "heading": "Check your email",
    "sentTo": "We sent a verification link to",
    "fallbackInbox": "your inbox",
    "linkExpiry": "Link expires in 24 hours",
    "didNotReceive": "Didn't receive it?",
    "resendLink": "Resend link",
    "sending": "Sending...",
    "linkResent": "Link resent. Please check your inbox."
   },
   "forgotPassword": {
    "heading": "Reset your password",
    "subtitle": "Enter your email. If an eligible account exists, we’ll send a password reset link.",
    "sendLink": "Send reset link",
    "sending": "Sending link…",
    "sentHeading": "Check your email",
    "sentSubtitle": "If an eligible account exists, a password reset link will be sent to your inbox.",
    "backToLogin": "Back to login",
    "emailRequired": "Please enter your email.",
    "couldNotSend": "Could not send the link. Please try again in a moment."
   },
   "notFound": {
    "heading": "Page not found",
    "subtitle": "The page you're looking for doesn't exist or has been moved. Let's get you back on track.",
    "goBack": "Go Back",
    "dashboard": "Dashboard"
   },
   "ethicsModal": {
    "title": "Code of Conduct & Terms",
    "scrollHint": "Please read to the end of the document to continue",
    "agree": "I have read and agree",
    "closeAria": "Close"
   }
  },
  "booking": {
   "navLabel": "Spar Booking",
   "pageTitle": "Judge Availability & Booking",
   "pageSubtitle": "Browse available judge schedules to book a slot or register your own availability.",
   "addAvailability": "Add availability",
   "filterAll": "All",
   "filterFree": "Free",
   "filterPaid": "Paid",
   "emptySlots": "No available judge slots for this week.",
   "emptyHint": "Try switching weeks or be the first judge to register.",
   "deleteTitle": "Cancel availability slot?",
   "deleteBody": "This removes the entire original availability, including its other free intervals. An availability with booked sessions cannot be removed.",
   "deleteError": "Could not remove availability. It may have booked sessions; refresh and try again.",
   "cancel": "Cancel",
   "delete": "Cancel slot",
   "bookSuccess": "Judge slot booked successfully!",
   "createSuccess": "Availability slots registered successfully!",
   "hourLabel": "Time",
   "thisWeek": "This week",
   "weekLabel": "Week: {start} – {end}",
   "bookedBadge": "Booked",
   "bookedTag": "Booked",
   "bookSlot": "Book slot",
   "bookingDurationHint": "Each spar lasts 2 hours.",
   "bookingTimeError": "Choose a start time that keeps the full 2-hour spar within the availability.",
   "tooShort": "Less than 2 hours remaining; this interval cannot be booked.",
   "futureTimeError": "Choose a valid start date and time in the future.",
   "addModalTitle": "Register Judge Availability",
   "addModalSubtitle": "Drag or click hours you can judge and select your judge type.",
   "step1SelectHours": "1. Drag or click to select hours:",
   "selectedHoursCount": "Selected: {slots} slot(s) ({hours} hr(s))",
   "dragHint": "Drag or click cells to select/unselect hours.",
   "step2JudgeType": "2. Judge option:",
   "freeJudgeTitle": "Volunteer Judge (Free)",
   "freeJudgeDesc": "Support debater community free of charge.",
   "paidJudgeTitle": "Paid Judge",
   "paidJudgeDesc": "The fee depends on the spar's seats and language.",
   "formatLabel": "Format supported:",
   "formatAll": "All formats",
   "formatAllWithBp": "All formats (WSDC & BP)",
   "formatWsdc": "WSDC",
   "participantEmailsLabel": "Debater invitation emails (optional):",
   "participantEmailsPlaceholder": "Up to 20 emails, separated by commas or newlines\nE.g. debater1@gmail.com, debater2@gmail.com",
   "openGoogleMeet": "Open Google Meet",
   "formatBp": "BP (British Parliamentary)",
   "notesLabel": "Notes (optional):",
   "notesPlaceholder": "E.g. Open to judging high school teams...",
   "cautionTitle": "Important notice for Judges",
   "cautionBody": "Please ensure you have adequate judging qualifications and commit to arriving on time for your registered slots to ensure a good experience for debaters.",
   "confirmRegistration": "Confirm Registration",
   "saving": "Saving…",
   "closeDialog": "Close"
  },
  "spars": {
   "nav": {
    "signIn": "Sign In",
    "signUp": "Sign Up"
   },
   "tabs": {
    "findSpars": "Find Spars",
    "upcoming": "Upcoming",
    "history": "History"
   },
   "actions": {
    "hostSpar": "Host a Spar",
    "searchPlaceholder": "Search by name...",
    "filter": "Filter",
    "allFormats": "All"
   },
   "pagination": {
    "previous": "Previous",
    "next": "Next"
   },
   "states": {
    "loading": "Loading spars...",
    "empty": "No spars match your filters."
   }
  },
  "sparnow": {
   "welcome": {
    "greeting": "Hi there! I can help you find a spar!"
   },
   "rules": {
    "question": "Choose your debate format",
    "options": [
     {
      "value": "WSDC",
      "label": "WSDC"
     },
     {
      "value": "BP",
      "label": "BP"
     }
    ]
   },
   "goal": {
    "question": "What's your Spar goal?",
    "options": [
     {
      "value": "compete",
      "label": "Tournament prep"
     },
     {
      "value": "improve",
      "label": "Improve skills"
     }
    ]
   },
   "participation": {
    "question": "Choose how you want to join",
    "options": [
     {
      "value": "individual",
      "label": "Individual registration"
     },
     {
      "value": "team-need-opponent",
      "label": "I have 1 team, need an opponent"
     },
     {
      "value": "need-judge",
      "label": "Have all teams, just need a Judge"
     }
    ]
   },
   "schedule": {
    "question": "Spars are ready for you at 8:00 PM on these days",
    "weekdays": [
     "SUN",
     "MON",
     "TUE",
     "WED",
     "THU",
     "FRI",
     "SAT"
    ]
   },
   "loading": {
    "stages": [
     "Finding a Spar that matches you...",
     "Did you know? Debatium takes only 5 minutes to find your Spar",
     "Need help? Reach out on Facebook"
    ]
   },
   "result": {
    "message": "Found {count} matching debate rooms!",
    "cta": "Sign in / Sign up to continue"
   },
   "actions": {
    "continue": "Continue",
    "skip": "Skip",
    "return": "Return to main page"
   }
  },
  "tournaments": {
   "hero": {
    "title": "Tournaments",
    "description": "Discover tournaments by rule, format, language, and date. Keep browsing simple, then jump into spar prep when you're ready.",
    "practiceCta": "Practice before a tournament",
    "addTournamentCta": "Add tournament"
   },
   "filters": {
    "searchPlaceholder": "Search tournaments...",
    "statusAll": "All Status",
    "statusOptions": {
     "all": "All Status",
     "upcoming": "Upcoming",
     "ongoing": "Ongoing",
     "ended": "Ended"
    },
    "filterButtonLabel": "Filters",
    "filterGroups": {
     "rule": "Debate rule",
     "format": "Format",
     "language": "Language"
    },
    "languageLabels": {
     "Vietnamese": "Vietnamese",
     "English": "English"
    }
   },
   "card": {
    "bookCta": "Book spar now",
    "noteLabel": "Note",
    "dateLabel": "Date",
    "statusLabels": {
     "upcoming": "Upcoming",
     "ongoing": "Ongoing",
     "ended": "Ended"
    },
    "empty": {
     "title": "No tournaments found.",
     "body": "Try changing your filters, or book a spar to keep practicing while waiting for the next competition.",
     "reset": "Reset filters",
     "practice": "Book a Spar"
    }
   },
   "status": {
    "ended": "Ended",
    "ongoing": "Ongoing",
    "upcoming": "Upcoming",
    "noTiming": "No timing available",
    "liveNow": "Live now",
    "comingSoon": "Coming soon",
    "startsTomorrow": "Starts tomorrow",
    "daysLeft": "{n} days left",
    "dayOf": "Day {d} of {total}",
    "ongoingToday": "Ongoing today",
    "justEndedToday": "Just ended today",
    "endedYesterday": "Ended yesterday",
    "endedDaysAgo": "Ended {n} days ago"
   },
   "addTournament": {
    "button": "Add tournament",
    "pill": "Add tournament",
    "title": "Create a new tournament draft",
    "description": "Paste the overview link and add a note. You can fill the rest of the details later.",
    "overviewLink": "Overview link",
    "overviewPlaceholder": "https://...",
    "note": "Note",
    "notePlaceholder": "Add a short note about this tournament",
    "cancel": "Cancel",
    "submit": "Request to add",
    "submitting": "Submitting...",
    "success": "Draft tournament sent",
    "submitError": "Unable to submit right now. Please try again."
   }
  },
  "jargon": {
   "title": "Jargon Dictionary",
   "subtitle": "Quick definitions for debate terminology.",
   "switchLanguageAriaLabel": "Chuyển sang tiếng Việt",
   "bookDemo": "Book a Demo",
   "dictionary": [
    {
     "term": "Spar (Sparring)",
     "def": "A practice match between two teams. Just like in boxing, it’s a non-competitive way to train before a real tournament."
    },
    {
     "term": "Motion",
     "def": "The specific topic or \"prompt\" that teams must argue for or against (e.g., \"This House believes that AI will replace teachers\")."
    },
    {
     "term": "WSDC / BP",
     "def": "These are the two most common \"rulebooks\" or formats for debate. WSDC is usually for high schoolers, while BP (British Parliamentary) mimics a real parliament with four teams."
    },
    {
     "term": "Debater",
     "def": "The students (typically aged 11–18) who are learning to argue, research, and think critically."
    },
    {
     "term": "Judge",
     "def": "An experienced person who watches the debate, decides which side was more persuasive, and provides educational feedback."
    },
    {
     "term": "Adjudication / OA",
     "def": "This is the \"verdict.\" After the debate, the judge explains why a team won or lost and gives advice on how to improve."
    }
   ]
  },
  "legal": "<h1>DEBATIUM</h1>\n<h2>Privacy Policy &amp; Terms of Use</h2>\n<blockquote>\n<p><strong>Reference Notice:</strong> This English version is provided for convenience and reference purposes only. The Vietnamese version (<code>privacy-terms.vi.md</code>) is the legally binding version. In the event of any discrepancy between this translation and the Vietnamese original, the Vietnamese version shall prevail.</p>\n</blockquote>\n<hr>\n<h2>1. Introduction</h2>\n<p>Welcome to Debatium — the platform that connects debaters, judges, and debate centers in Vietnam. We built Debatium with the goal of helping the debate community access practice opportunities, find spar partners, and accumulate adjudication experience in a more accessible and transparent way.</p>\n<p>This Privacy Policy and Terms of Use (\"Policy\") applies to all users who access and use the Debatium platform, including the web application, API, and related services (\"Platform\"). By creating an account and using the Platform, you agree to be bound by this Policy.</p>\n<h2>2. Data We Collect</h2>\n<p>When you use Debatium, we collect the following types of data:</p>\n<h3>2.1. Account Information</h3>\n<ul>\n<li>Full name and username (required)</li>\n<li>Gmail address used for login and notifications</li>\n<li>Profile picture (if you choose to upload one)</li>\n</ul>\n<h3>2.2. Debater Profile</h3>\n<ul>\n<li>Tournament history: tournament name, year attended, scale, and format (BP/WSDC/AP)</li>\n<li>Breaking rank and achievements at tournaments (Quarter Finalist, Semi Finalist, Finalist, Champion, etc.)</li>\n<li>Weekly availability schedule that you self-declare</li>\n</ul>\n<h3>2.3. Judge Profile</h3>\n<ul>\n<li>Number of preliminary and elimination rounds adjudicated at each tournament</li>\n<li>Judge Level automatically calculated from adjudication experience (Novice / Intermediate / Advanced / Expert)</li>\n<li>Adjudication role: Chair or Panelist</li>\n</ul>\n<h3>2.4. Platform Activity Data</h3>\n<ul>\n<li>Spar history: opponents, match results, scores, and feedback from judges</li>\n<li>Spar join requests (Join Requests) you have sent or received</li>\n<li>In-app notification history</li>\n</ul>\n<h3>2.5. Technical Data</h3>\n<ul>\n<li>IP address, browser type, and session information</li>\n<li>Access timestamps and interactions with Platform features</li>\n</ul>\n<p>Information related to coin top-up transactions may be processed by a payment provider and stored to operate and reconcile transactions.</p>\n<h2>3. How We Use Your Data</h2>\n<p>Debatium uses your data for the following purposes:</p>\n<h3>3.1. Operating Core Features</h3>\n<ul>\n<li>Running the Greedy Matching algorithm to pair debaters and find suitable judges</li>\n<li>Automatically calculating Judge Level based on your adjudication experience</li>\n<li>Displaying your profile to debaters, judges, and hosts within the community</li>\n<li>Managing spar schedules, lobbies, and match statuses</li>\n</ul>\n<h3>3.2. Notifications and Reminders</h3>\n<ul>\n<li>Sending in-app notifications about match results, join requests, and scoring outcomes</li>\n<li>Sending email reminders before matches (24 hours and 1 hour in advance)</li>\n<li>Generating and sharing Google Meet links for spar sessions</li>\n</ul>\n<h3>3.3. Platform Improvement</h3>\n<ul>\n<li>Analyzing user behavior to improve the experience and optimize the matching algorithm</li>\n<li>Detecting and addressing technical errors, fraud, or policy violations</li>\n</ul>\n<h3>3.4. Legal Compliance</h3>\n<ul>\n<li>Meeting legal requirements and personal data protection regulations under Vietnamese law</li>\n</ul>\n<h2>4. Data Sharing</h2>\n<p>Debatium does not sell your personal data. We only share data in the following circumstances:</p>\n<h3>4.1. Sharing Within the Debatium Community</h3>\n<ul>\n<li>Your debater profile and judge profile (username, experience, Judge Level) are displayed publicly to other members on the Platform to facilitate the matching process and join request reviews</li>\n<li>Scores and feedback from judges are only visible to the debater being assessed, the judge, and the host of that specific match</li>\n</ul>\n<h3>4.2. Third-Party Service Providers</h3>\n<ul>\n<li>Google (Google Meet, Google Calendar API): to automatically generate meeting links for spar sessions</li>\n<li>Email delivery services (SendGrid or AWS SES): to send notifications and reminders</li>\n<li>Cloud infrastructure providers (AWS or DigitalOcean): to host and operate the Platform</li>\n</ul>\n<p>All third-party providers are contractually obligated to protect your data in accordance with applicable laws and regulations.</p>\n<h3>4.3. Legal Requirements</h3>\n<ul>\n<li>We may disclose data when required by a competent government authority through proper legal process</li>\n</ul>\n<h2>5. Your Rights</h2>\n<p>You have the following rights regarding your personal data on Debatium:</p>\n<h3>5.1. Right to Access and View Data</h3>\n<p>You have the right to request access to personal data that Debatium stores, including your debater profile, spar history, and scores. Please contact <strong>contact@debatium.org</strong> for assistance.</p>\n<h3>5.2. Right to Edit and Update</h3>\n<p>You may edit your personal information, tournament profile, and availability schedule at any time through the Profile page. All changes take effect immediately and influence subsequent matching results.</p>\n<h3>5.3. Right to Delete Data</h3>\n<p>You may request deletion of your account and all associated personal data. When you delete your account:</p>\n<ul>\n<li>Your profile will no longer be visible to other users</li>\n<li>Your spar history and scores will be hidden (soft delete for 30 days, then permanently deleted)</li>\n<li>Data already used to calculate scores in completed matches will be retained in anonymized form to preserve the integrity of those results</li>\n</ul>\n<h3>5.4. Right to Object and Restrict Processing</h3>\n<p>You may disable certain types of notifications (email, in-app) in the Notification Settings section.</p>\n<p><strong>Note:</strong> Disabling in-app notifications is not supported, as these are essential information required to operate the Platform.</p>\n<h3>5.5. Right to Withdraw Consent</h3>\n<p>You may withdraw your consent to this Policy at any time by deleting your account. Withdrawal of consent does not affect the lawfulness of data processing carried out prior to that withdrawal.</p>\n<p>To exercise any of the rights listed above, please contact: <strong>contact@debatium.org</strong></p>\n<h2>6. Data Storage and Security</h2>\n<p>Your data is stored on secure server infrastructure with appropriate technical safeguards, including HTTPS encryption for all connections, password hashing using bcrypt, and user authentication via JWT tokens.</p>\n<p>We retain your data for the duration that your account remains active. After account deletion, data will be permanently deleted within 30 days, unless the law requires longer retention.</p>\n<h2>7. Terms of Use</h2>\n<h3>7.1. Eligibility</h3>\n<ul>\n<li>You must be at least 13 years of age to use Debatium</li>\n<li>You are responsible for the accuracy of the information in your profile</li>\n<li>Each person may only register one account</li>\n</ul>\n<h3>7.2. Prohibited Conduct</h3>\n<ul>\n<li>Falsifying tournament information or achievements to gain an unfair advantage in the matching process</li>\n<li>Using another person's account or sharing login credentials</li>\n<li>Sending spam, harassing, or causing harm to other members</li>\n<li>Interfering with Debatium's technical systems</li>\n</ul>\n<h3>7.3. Enforcement</h3>\n<p>Debatium reserves the right to suspend or delete accounts that violate the Terms of Use without prior notice in serious cases. For minor violations, we will issue a warning first.</p>\n<h2>8. Policy Changes</h2>\n<p>Debatium may update this Policy from time to time. All material changes will be communicated via email and in-app notification at least 7 days before taking effect. Continued use of the Platform after that date constitutes acceptance of the updated Policy.</p>\n<h2>9. Contact</h2>\n<p>For any questions, complaints, or requests relating to personal data, please contact:</p>\n<ul>\n<li><strong>Email:</strong> contact@debatium.org</li>\n<li><strong>Response time:</strong> within 5 business days</li>\n</ul>\n<p>This Policy is governed by the laws of the Socialist Republic of Vietnam. The Vietnamese version is the legally binding version.</p>"
 }
};

const TOURNAMENTS = [
 {
  "id": "t-001",
  "name": "Axolotl Debate Open",
  "start": "2026-04-30",
  "end": "2026-05-01",
  "dateText": "30/04/2026 – 01/05/2026",
  "rule": "WSDC",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "Vietnamese",
   "English"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online, ngôn ngữ tiếng Việt và tiếng Anh.",
  "status": "ended",
  "url": "https://www.facebook.com/photo.php?fbid=122167483562071463&set=pb.61552143891294.-2207520000&type=3"
 },
 {
  "id": "t-002",
  "name": "Bac Ninh Debate Open 2026",
  "start": "2026-05-02",
  "end": "2026-05-03",
  "dateText": "02/05/2026 – 03/05/2026",
  "rule": "WSDC",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online, ngôn ngữ tiếng Việt.",
  "status": "ended",
  "url": "https://www.facebook.com/photo.php?fbid=1387017350113826&set=pb.100064167219746.-2207520000&type=3"
 },
 {
  "id": "t-003",
  "name": "NEU Debate Open 2026",
  "start": "2026-05-09",
  "end": "2026-05-10",
  "dateText": "09/05/2026 – 10/05/2026",
  "rule": "BP",
  "formats": [
   "Hybrid"
  ],
  "location": "Đại học Kinh tế Quốc dân",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật BP, hình thức online & offline, ngôn ngữ tiếng Việt. Địa điểm tổ chức: Đại học Kinh tế Quốc dân.",
  "status": "ended",
  "url": "https://www.facebook.com/photo.php?fbid=1629173059208288&set=pb.100063468281393.-2207520000&type=3",
  "note": "Chung kết offline 13/5"
 },
 {
  "id": "t-004",
  "name": "UL Debate Tournament 2026",
  "start": "2026-05-16",
  "end": "2026-05-17",
  "dateText": "16/05/2026 – 17/05/2026",
  "rule": "WSDC",
  "formats": [
   "Hybrid"
  ],
  "location": "ĐHQGHN",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online & offline, ngôn ngữ tiếng Việt. Địa điểm tổ chức: ĐHQGHN.",
  "status": "ended",
  "url": "https://www.facebook.com/photo.php?fbid=906555555713558&set=pb.100090773656388.-2207520000&type=3",
  "note": "Chung kết offline 24/5"
 },
 {
  "id": "t-005",
  "name": "HUST Debate Open Championship 2026",
  "start": null,
  "end": null,
  "dateText": "5/2026",
  "rule": "WSDC",
  "formats": [
   "Hybrid"
  ],
  "location": "Đại học Bách khoa Hà Nội",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online & offline, ngôn ngữ tiếng Việt. Địa điểm tổ chức: Đại học Bách khoa Hà Nội.",
  "status": "upcoming",
  "url": "https://www.facebook.com/photo.php?fbid=1361472236016828&set=pb.100064621934778.-2207520000&type=3",
  "note": "Chung kết offline 22/5"
 },
 {
  "id": "t-006",
  "name": "Phong Uc Debate Open 2026",
  "start": "2026-05-23",
  "end": "2026-05-24",
  "dateText": "23/05/2026 – 24/05/2026",
  "rule": "WSDC",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": "https://www.facebook.com/puds.since2024/posts/pfbid0BFeUv2DTKYdPz1qRswzLJVwhgpjJtVkUkYHA7eCQpQartiRW86Z9HL1zzPbd3eq1l"
 },
 {
  "id": "t-007",
  "name": "F•RIOT Debate Open 2026",
  "start": "2026-05-30",
  "end": "2026-05-31",
  "dateText": "30/05/2026 – 31/05/2026",
  "rule": "WSDC",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": "https://www.facebook.com/photo?fbid=995987102759411&set=a.209977778027018"
 },
 {
  "id": "t-008",
  "name": "Gia Định Debate Tournament 2026",
  "start": "2026-06-04",
  "end": "2026-06-05",
  "dateText": "04/06/2026 – 05/06/2026",
  "rule": "WSDC",
  "formats": [
   "Offline"
  ],
  "location": "Trường Cao đẳng Bách Khoa Sài Gòn cơ sở 2",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức offline, ngôn ngữ tiếng Việt. Địa điểm tổ chức: Trường Cao đẳng Bách Khoa Sài Gòn cơ sở 2.",
  "status": "upcoming",
  "url": "https://www.facebook.com/giadinhdebatetournament.24/posts/pfbid0svhHkKXNiBfb46Uxi8Bnm4R8JUnGtsGMvPfy38tY4FF4sHpufwX3bDGrAWJFqzP5l"
 },
 {
  "id": "t-009",
  "name": "Equality For Minority Debate Open",
  "start": "2026-06-06",
  "end": "2026-06-07",
  "dateText": "06/06/2026 – 07/06/2026",
  "rule": "WSDC",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid033nJcEYANxgyeos7coaopngPHMhrYk3upL5bGyCHcxdUNepXoo569mNWDF9LVU7BWl&id=61570962413622"
 },
 {
  "id": "t-010",
  "name": "Hanoi Debate Tournament 2026",
  "start": "2026-06-13",
  "end": "2026-06-14",
  "dateText": "13/06/2026 – 14/06/2026",
  "rule": "WSDC",
  "formats": [
   "Offline"
  ],
  "location": "Trường Đại Học Anh Quốc Việt Nam",
  "languages": [
   "Vietnamese",
   "English"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức offline, ngôn ngữ tiếng Việt và tiếng Anh. Địa điểm tổ chức: Trường Đại Học Anh Quốc Việt Nam.",
  "status": "upcoming",
  "url": "https://www.facebook.com/100057187670551/posts/1500210788561829/?rdid=qoxFeF9fGHdWl1zB"
 },
 {
  "id": "t-011",
  "name": "DIFFERO DEBATE OPEN 2026",
  "start": "2026-06-20",
  "end": "2026-06-21",
  "dateText": "20/06/2026 – 21/06/2026",
  "rule": "WSDC",
  "formats": [
   "Offline"
  ],
  "location": "THPT Chuyên Nguyễn Trãi - Hải Phòng (Hải Dương)",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức offline, ngôn ngữ tiếng Việt. Địa điểm tổ chức: THPT Chuyên Nguyễn Trãi - Hải Phòng (Hải Dương).",
  "status": "upcoming",
  "url": "https://www.facebook.com/DIFFEROdebateclub/posts/pfbid0nCutBCoTHSCWH9j85jRP1cy4K5xiQSsyge5YkfSktActoVvtWfJrY4anp5hqRdRMl"
 },
 {
  "id": "t-012",
  "name": "ZOO NATIONAL GATHERING CUP 2026",
  "start": "2026-06-25",
  "end": "2026-06-26",
  "dateText": "25/06/2026 – 26/06/2026",
  "rule": "WSDC",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": "https://www.facebook.com/zoonationalgatheringcup26/posts/pfbid0mSuELmHNzUjcSKJwwB2k8tsDRFETnCZJs9EuKQcDyzabmsmsHzfPcDRFDzEkGCRZl"
 },
 {
  "id": "t-013",
  "name": "Vietnam Women and Queer Open 2026",
  "start": "2026-06-27",
  "end": "2026-06-28",
  "dateText": "27/06/2026 – 28/06/2026",
  "rule": "WSDC",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": "https://www.facebook.com/photo/?fbid=982547380772572&set=a.206687488358569"
 },
 {
  "id": "t-014",
  "name": "Vietnam Intervarsity Debating Championship",
  "start": null,
  "end": null,
  "dateText": "6/2026",
  "rule": "AP",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "English"
  ],
  "overview": "Giải tranh biện theo luật AP, hình thức online, ngôn ngữ tiếng Anh.",
  "status": "upcoming",
  "url": "https://www.facebook.com/vietnamintervarsitydebatingchampionship/posts/pfbid02TnBmopbm761yQiZzpvMXgjUiH9zunETqKRFejpYE5foyZRudh6ENpUUMWED6TjQ9l"
 },
 {
  "id": "t-015",
  "name": "Vung Tau Debate Open 2026",
  "start": "2026-07-04",
  "end": "2026-07-05",
  "dateText": "04/07/2026 – 05/07/2026",
  "rule": "WSDC",
  "formats": [
   "Offline"
  ],
  "location": "Chưa cập nhật",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức offline, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": "https://www.facebook.com/vtdc2023/posts/pfbid0RGwdw5jn3HRWiNZ7fXqawcMcV6HJFrkcszpA7cWLM5KguDuu3K1xVAd4YpWTAxMql"
 },
 {
  "id": "t-016",
  "name": "Gravitas Debate Open 2026",
  "start": "2026-07-08",
  "end": "2026-07-09",
  "dateText": "08/07/2026 – 09/07/2026",
  "rule": "WSDC",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": "https://www.facebook.com/GravitasDebateClub2223/posts/pfbid02stdFY6jmSEAAFtkoFisCKx8Cj4tF1yz3czRXLtYuVhXLEvn82RHhyoW4QyTNkUQzl"
 },
 {
  "id": "t-017",
  "name": "Hai Phong Debate Open 2026",
  "start": "2026-07-11",
  "end": "2026-07-12",
  "dateText": "11/07/2026 – 12/07/2026",
  "rule": "WSDC",
  "formats": [
   "Offline"
  ],
  "location": "Hải Phòng",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức offline, ngôn ngữ tiếng Việt. Địa điểm tổ chức: Hải Phòng.",
  "status": "upcoming",
  "url": "https://www.facebook.com/logians.hideout/posts/pfbid022HvVx6YWvx9c9GiuDQyJRgkE9NpduGz9NAZysxT2ymexPCeCKVEXgugsLixHjYMWl"
 },
 {
  "id": "t-018",
  "name": "Dong Nai Debate Championship 2026",
  "start": null,
  "end": null,
  "dateText": "7/2026",
  "rule": "WSDC",
  "formats": [
   "Unknown"
  ],
  "location": "Chưa cập nhật",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức chưa cập nhật hình thức, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": ""
 },
 {
  "id": "t-019",
  "name": "Phoenix Pre-NSDC 2026",
  "start": "2026-07-18",
  "end": "2026-07-19",
  "dateText": "18/07/2026 – 19/07/2026",
  "rule": "WSDC",
  "formats": [
   "Online"
  ],
  "location": "Online",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức online, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": ""
 },
 {
  "id": "t-020",
  "name": "Can Tho Debate Open 2026",
  "start": null,
  "end": null,
  "dateText": "7/2026",
  "rule": "WSDC",
  "formats": [
   "Offline"
  ],
  "location": "Chưa cập nhật",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức offline, ngôn ngữ tiếng Việt.",
  "status": "upcoming",
  "url": ""
 },
 {
  "id": "t-021",
  "name": "National School Debating Championship 2026",
  "start": "2026-07-24",
  "end": "2026-07-26",
  "dateText": "24/07/2026 – 26/07/2026",
  "rule": "WSDC",
  "formats": [
   "Offline"
  ],
  "location": "Hà Nội",
  "languages": [
   "Vietnamese"
  ],
  "overview": "Giải tranh biện theo luật WSDC, hình thức offline, ngôn ngữ tiếng Việt. Địa điểm tổ chức: Hà Nội.",
  "status": "upcoming",
  "url": "https://www.facebook.com/photo/?fbid=1541987264603889&set=a.489437173192242"
 },
 {
  "id": "t-022",
  "name": "Vietnam Youth Debate Tournament 2026",
  "start": null,
  "end": null,
  "dateText": "8/2026",
  "rule": "BP",
  "formats": [
   "Offline"
  ],
  "location": "Hà Nội",
  "languages": [
   "Vietnamese",
   "English"
  ],
  "overview": "Giải tranh biện theo luật BP, hình thức offline, ngôn ngữ tiếng Việt và tiếng Anh. Địa điểm tổ chức: Hà Nội.",
  "status": "upcoming",
  "url": ""
 },
 {
  "id": "t-023",
  "name": "Hanoi APB 2026",
  "start": "2026-08-22",
  "end": "2026-08-29",
  "dateText": "22/08/2026 – 29/08/2026",
  "rule": "BP",
  "formats": [
   "Offline"
  ],
  "location": "VinUniversity",
  "languages": [
   "English"
  ],
  "overview": "Giải tranh biện theo luật BP, hình thức offline, ngôn ngữ tiếng Anh. Địa điểm tổ chức: VinUniversity.",
  "status": "upcoming",
  "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0QruwfrDevQoPHrGHtJhtjWZEq14h2eGtcys8TAPL8WbuEyU8sGA5djg79DJADdvFl&id=61579875337715"
 }
];
