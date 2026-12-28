/* Text for the parts of the site that use the database: accounts, spar history, the Data page and the Admin page. */
const DB_COPY = {
  vi: {
    role: 'Bạn là ai?', roleRequired: 'Hãy chọn bạn là debater hay giám khảo', roles: { Debater: 'Debater', Judge: 'Giám khảo', Admin: 'Quản trị viên' },
    roleHints: { Debater: 'Tôi muốn tham gia tranh biện', Judge: 'Tôi muốn chấm các trận spar' },
    fields: { city: 'Thành phố', institution: 'Cấp học', experience: 'Kinh nghiệm tranh biện', channel: 'Bạn biết đến trang qua đâu?', judgeLevel: 'Cấp độ giám khảo', years: 'Số năm kinh nghiệm' },
    choose: 'Chọn...', choiceRequired: 'Hãy trả lời tất cả các mục', loginName: 'Email hoặc tên người dùng',
    created: 'Đã tạo tài khoản. Bạn đã đăng nhập.', logout: 'Đăng xuất', noGoogle: 'Bản demo chưa hỗ trợ Google. Hãy dùng biểu mẫu.',
    noEmail: 'Bản demo không gửi email.', notBuilt: 'Bản demo chưa có tính năng này.',
    errors: { username_taken: 'Tên người dùng này đã có người dùng', email_taken: 'Email này đã được đăng ký', username_invalid: 'Tên người dùng cần 3–30 chữ cái, chữ số hoặc dấu gạch dưới',
      email_invalid: 'Email không hợp lệ', years_invalid: 'Số năm kinh nghiệm phải từ 0 đến 99', bad_login: 'Email, tên người dùng hoặc mật khẩu không đúng',
      invalid: 'Hãy kiểm tra lại thông tin bạn đã nhập', offline: 'Không kết nối được máy chủ. Hãy chạy python3 server.py rồi thử lại.', other: 'Đã có lỗi xảy ra. Vui lòng thử lại.' },
    sample: 'Dữ liệu mẫu', loading: 'Đang tải...', coins: '{n} xu', debaters: '{n} debater', noJudge: 'Không có giám khảo', previous: 'Trang trước', next: 'Trang sau',
    data: { nav: 'Dữ liệu', title: 'Dữ liệu Debatiom', intro: '7 bảng, ghi lại hoạt động từ {from} đến {to}. Trang này chỉ hiển thị số tổng hợp, không có thông tin cá nhân.',
      rows: '{n} dòng', columns: 'Các cột ({n})', column: 'Cột', key: 'Khóa', meaning: 'Ý nghĩa', numbers: 'Các con số chính', measure: 'Chỉ số', count: 'Số lượng', min: 'Nhỏ nhất', median: 'Trung vị', mean: 'Trung bình', max: 'Lớn nhất',
      measures: { balance: 'Số dư của debater (xu)', years: 'Kinh nghiệm của giám khảo (năm)', topup: 'Mỗi lần nạp tiền (VND)', sparMinutes: 'Thời lượng spar (phút)', visitMinutes: 'Thời lượng truy cập (phút)' } },
    admin: { nav: 'Quản trị', title: 'Quản trị', intro: 'Chỉ xem. Mã băm mật khẩu luôn được ẩn.', search: 'Tìm trong bảng này', total: '{n} dòng', none: 'Không có dòng nào phù hợp', denied: 'Trang này chỉ dành cho quản trị viên.' },
  },
  en: {
    role: 'Who are you signing up as?', roleRequired: 'Choose whether you are a debater or a judge', roles: { Debater: 'Debater', Judge: 'Judge', Admin: 'Admin' },
    roleHints: { Debater: 'I want to debate in spars', Judge: 'I want to judge spars' },
    fields: { city: 'City', institution: 'School level', experience: 'Debating experience', channel: 'How did you hear about us?', judgeLevel: 'Judge level', years: 'Years of experience' },
    choose: 'Choose...', choiceRequired: 'Please answer every question', loginName: 'Email or username',
    created: 'Account created. You are signed in.', logout: 'Log out', noGoogle: 'This demo does not support Google. Please use the form.',
    noEmail: 'This demo does not send emails.', notBuilt: 'This demo does not have that feature yet.',
    errors: { username_taken: 'That username is already taken', email_taken: 'That email is already registered', username_invalid: 'Usernames need 3–30 letters, digits or underscores',
      email_invalid: 'That email address is not valid', years_invalid: 'Years of experience must be from 0 to 99', bad_login: 'Wrong email, username or password',
      invalid: 'Please check what you entered', offline: 'Cannot reach the server. Run python3 server.py and try again.', other: 'Something went wrong. Please try again.' },
    sample: 'Sample data', loading: 'Loading...', coins: '{n} coins', debaters: '{n} debaters', noJudge: 'No judge', previous: 'Previous page', next: 'Next page',
    data: { nav: 'Data', title: 'Debatiom data', intro: '7 tables covering activity from {from} to {to}. This page shows totals only, with no personal details.',
      rows: '{n} rows', columns: 'Columns ({n})', column: 'Column', key: 'Key', meaning: 'Meaning', numbers: 'Key numbers', measure: 'Measure', count: 'Count', min: 'Lowest', median: 'Median', mean: 'Average', max: 'Highest',
      measures: { balance: 'Debater balance (coins)', years: 'Judge experience (years)', topup: 'Each top-up (VND)', sparMinutes: 'Spar length (minutes)', visitMinutes: 'Visit length (minutes)' } },
    admin: { nav: 'Admin', title: 'Admin', intro: 'View only. Password hashes are always hidden.', search: 'Search this table', total: '{n} rows', none: 'No matching rows', denied: 'This page is for admins only.' },
  },
};

/* Sign-up choices. Must match CHOICES in server.py. */
const CHOICES = {
  city: ['Hanoi', 'Ho Chi Minh City', 'Hai Phong', 'Da Nang', 'Can Tho', 'Hue', 'Other'],
  institution: ['Junior High School', 'High School', 'Other'],
  experience: ['Novice', 'Intermediate', 'Advanced'],
  channel: ['Facebook', 'TikTok', 'Google', 'FriendReferral', 'SchoolClub', 'Other'],
  judgeLevel: ['Regional', 'National', 'International'],
};

/* Stored value -> [Vietnamese, English]. Values that are missing here are shown as stored. */
const VALUES = {
  Hanoi: ['Hà Nội', 'Hanoi'], 'Ho Chi Minh City': ['TP. Hồ Chí Minh', 'Ho Chi Minh City'], 'Hai Phong': ['Hải Phòng', 'Hai Phong'], 'Da Nang': ['Đà Nẵng', 'Da Nang'], 'Can Tho': ['Cần Thơ', 'Can Tho'], Hue: ['Huế', 'Hue'], Other: ['Khác', 'Other'],
  'Junior High School': ['THCS', 'Junior high school'], 'High School': ['THPT', 'High school'], Novice: ['Mới bắt đầu', 'Novice'], Intermediate: ['Trung cấp', 'Intermediate'], Advanced: ['Nâng cao', 'Advanced'],
  FriendReferral: ['Bạn bè giới thiệu', 'A friend'], SchoolClub: ['Câu lạc bộ trường', 'School club'], Regional: ['Khu vực', 'Regional'], National: ['Quốc gia', 'National'], International: ['Quốc tế', 'International'],
  Judge: ['Giám khảo', 'Judge'], Confirmed: ['Đã xác nhận', 'Confirmed'], Cancelled: ['Đã hủy', 'Cancelled'], TooFewDebaters: ['Thiếu debater', 'Too few debaters'], HostCancelled: ['Chủ phòng hủy', 'Host cancelled'],
  NoJudge: ['Không có giám khảo', 'No judge'], NoJudgeTooFewDebaters: ['Thiếu cả giám khảo và debater', 'No judge and too few debaters'], Paid: ['Trả phí', 'Paid'], Free: ['Miễn phí', 'Free'], English: ['Tiếng Anh', 'English'], Vietnamese: ['Tiếng Việt', 'Vietnamese'],
  Prepared: ['Chuẩn bị trước', 'Prepared'], Impromptu: ['Ứng biến', 'Impromptu'], Education: ['Giáo dục', 'Education'], Society: ['Xã hội', 'Society'], Technology: ['Công nghệ', 'Technology'], Economics: ['Kinh tế', 'Economics'], Environment: ['Môi trường', 'Environment'], Politics: ['Chính trị', 'Politics'],
  Accepted: ['Được nhận', 'Accepted'], Rejected: ['Bị từ chối', 'Rejected'], Exited: ['Đã rời', 'Left'], Search: ['Tìm kiếm', 'Search'], InviteLink: ['Liên kết mời', 'Invite link'], Present: ['Có mặt', 'Present'], Late: ['Đến muộn', 'Late'], NoShow: ['Vắng mặt', 'No-show'],
  Deduct: ['Trừ xu', 'Deduction'], Top_Up: ['Nạp xu', 'Top-up'], BankApp: ['Ứng dụng ngân hàng', 'Bank app'], EWallet: ['Ví điện tử', 'E-wallet'], Mobile: ['Điện thoại', 'Mobile'], Desktop: ['Máy tính', 'Desktop'],
};

/* Data dictionary, in ERD order. about and columns: [Vietnamese, English]; key: PK, FK or both. */
const DICTIONARY = [
  { table: 'User', about: ['Mọi người có tài khoản. Mỗi người là debater hoặc giám khảo, không bao giờ là cả hai.', 'Everyone with an account. Each person is a debater or a judge, never both.'], columns: [
    ['User_ID', 'PK', 'Mã người dùng: D cho debater, J cho giám khảo', 'User code: D for debaters, J for judges'], ['Full_Name', '', 'Họ và tên', 'Full name'], ['Username', '', 'Tên người dùng, không trùng nhau', 'Public name, unique'],
    ['Email', '', 'Email đăng nhập, không trùng nhau', 'Sign-in email, unique'], ['Password_Hash', '', 'Mật khẩu đã mã hóa một chiều, không bao giờ hiển thị', 'Scrambled password, never shown'], ['User_Type', '', 'Debater hoặc giám khảo', 'Debater or judge'],
    ['City', '', 'Thành phố', 'Home city'], ['Registered_At', '', 'Thời điểm đăng ký', 'When they signed up']] },
  { table: 'Debater', about: ['Thông tin riêng của debater, mỗi người một dòng.', 'Details that only debaters have, one row each.'], columns: [
    ['Debater_ID', 'PK, FK', 'Trùng với User_ID', 'Same as User_ID'], ['Institution_Level', '', 'Cấp học', 'School level'], ['Current_Balance', '', 'Số xu hiện có', 'Coins they have now'],
    ['Experience_Level', '', 'Kinh nghiệm tranh biện', 'Debating experience'], ['Signup_Channel', '', 'Nơi họ biết đến trang', 'How they heard about the site']] },
  { table: 'Judge', about: ['Thông tin riêng của giám khảo, mỗi người một dòng.', 'Details that only judges have, one row each.'], columns: [
    ['Judge_ID', 'PK, FK', 'Trùng với User_ID', 'Same as User_ID'], ['Judge_Level', '', 'Cấp độ giám khảo', 'Judging level'], ['Years_Experience', '', 'Số năm kinh nghiệm', 'Years of experience']] },
  { table: 'Spar_Details', about: ['Các trận spar: thời gian, phí, ngôn ngữ và chủ đề.', 'The practice debates (spars): time, fee, language and topic.'], columns: [
    ['Spar_ID', 'PK', 'Mã trận spar', 'Spar code'], ['Spar_Status', '', 'Đã xác nhận hoặc đã hủy', 'Confirmed or cancelled'], ['Fee_Mode', '', 'Miễn phí hoặc trả phí', 'Free or paid'], ['Start_Time', '', 'Giờ bắt đầu', 'Start time'], ['End_Time', '', 'Giờ kết thúc', 'End time'],
    ['Fee_Coins', '', 'Phí tính bằng xu, 0 nếu miễn phí', 'Fee in coins, 0 when free'], ['Language', '', 'Ngôn ngữ tranh biện', 'Debate language'], ['Motion_Type', '', 'Kiến nghị chuẩn bị trước hoặc ứng biến', 'Motion prepared in advance or impromptu'], ['Motion_Topic', '', 'Chủ đề của kiến nghị', 'Topic of the motion'],
    ['Confirmed_At', '', 'Thời điểm xác nhận, trống nếu đã hủy', 'When it was confirmed, empty if cancelled'], ['Cancel_Reason', '', 'Lý do hủy, trống nếu đã xác nhận', 'Why it was cancelled, empty if confirmed']] },
  { table: 'Spar_Booking', about: ['Mỗi yêu cầu tham gia một trận spar, của một debater hoặc một giám khảo.', 'Each request to join a spar, made by one debater or one judge.'], columns: [
    ['Booking_ID', 'PK', 'Mã đặt chỗ', 'Booking code'], ['Spar_ID', 'FK', 'Trận spar', 'Which spar'], ['Judge_ID', 'FK', 'Giám khảo, trống nếu là debater', 'The judge, empty for a debater'], ['Debater_ID', 'FK', 'Debater, trống nếu là giám khảo', 'The debater, empty for a judge'],
    ['Is_Host', '', '1 nếu là người tạo trận; mỗi trận có đúng một', '1 for the person who created the spar; exactly one each'], ['Booking_Status', '', 'Được nhận, bị từ chối hoặc đã rời', 'Accepted, rejected or left'], ['Created_At', '', 'Thời điểm gửi yêu cầu', 'When the request was made'],
    ['Join_Method', '', 'Tìm kiếm hoặc liên kết mời, trống với người tạo', 'Search or invite link, empty for the host'], ['Team_Side', '', 'Phe ủng hộ hoặc phản đối', 'Proposition or opposition'], ['Speaker_Position', '', 'Thứ tự nói trong đội', 'Speaking order in the team'], ['Attendance_Status', '', 'Có mặt, đến muộn hoặc vắng mặt', 'Present, late or no-show']] },
  { table: 'Transaction', about: ['Mỗi lần số xu của debater thay đổi.', "Every change to a debater's coins."], columns: [
    ['Transaction_ID', 'PK', 'Mã giao dịch', 'Transaction code'], ['Debater_ID', 'FK', 'Debater sở hữu số xu', 'Whose coins'], ['Spar_ID', 'FK', 'Trận spar được trả phí, trống khi nạp xu', 'The spar paid for, empty for a top-up'], ['Transaction_Type', '', 'Nạp xu hoặc trừ xu', 'Top-up or deduction'], ['Amount', '', 'Số xu thay đổi', 'Number of coins'],
    ['Current_Balance', '', 'Số dư sau giao dịch', 'Balance after the transaction'], ['Timestamp', '', 'Thời điểm giao dịch', 'When it happened'], ['Amount_VND', '', 'Số tiền đã trả, chỉ khi nạp xu', 'Money paid, top-ups only'], ['Payment_Method', '', 'Cách trả tiền, chỉ khi nạp xu', 'How it was paid, top-ups only'], ['Payment_Reference', '', 'Mã thanh toán, chỉ khi nạp xu', 'Payment code, top-ups only']] },
  { table: 'Site_Visit', about: ['Các lượt truy cập trang. Sau 30 phút không hoạt động, lượt mới bắt đầu.', 'Visits to the site. After 30 minutes without activity, a new visit starts.'], columns: [
    ['Visit_ID', 'PK', 'Mã lượt truy cập', 'Visit code'], ['Visitor_ID', '', 'Mã khách truy cập, kể cả khi chưa đăng nhập', 'Visitor code, even when signed out'], ['User_ID', 'FK', 'Người dùng, trống nếu chưa đăng nhập', 'The user, empty until they sign in'], ['Visit_Start', '', 'Bắt đầu truy cập', 'Start of the visit'], ['Last_Activity_At', '', 'Hoạt động cuối cùng', 'Last activity'], ['Device_Type', '', 'Điện thoại hoặc máy tính', 'Mobile or desktop']] },
];
