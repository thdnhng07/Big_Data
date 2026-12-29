/* Text for the parts of the site that use the database: accounts, spars, coins, the Data page and the Admin page. */
const DB_COPY = {
  vi: {
    role: 'Bạn là ai?', roleRequired: 'Hãy chọn bạn là debater hay giám khảo', roles: { Debater: 'Debater', Judge: 'Giám khảo', Admin: 'Quản trị viên' },
    roleHints: { Debater: 'Tôi muốn tham gia tranh biện', Judge: 'Tôi muốn chấm các trận spar' },
    fields: { city: 'Thành phố', institution: 'Cấp học', experience: 'Kinh nghiệm tranh biện', channel: 'Bạn biết đến trang qua đâu?', language: 'Ngôn ngữ', motionType: 'Loại kiến nghị', motionTopic: 'Chủ đề', judgeLevel: 'Cấp độ giám khảo', years: 'Số năm kinh nghiệm' },
    choose: 'Chọn...', choiceRequired: 'Hãy trả lời tất cả các mục', loginName: 'Email hoặc tên người dùng',
    created: 'Đã tạo tài khoản. Bạn đã đăng nhập.', logout: 'Đăng xuất', noGoogle: 'Bản demo chưa hỗ trợ Google. Hãy dùng biểu mẫu.',
    noEmail: 'Bản demo không gửi email.', notBuilt: 'Bản demo chưa có tính năng này.',
    errors: { username_taken: 'Tên người dùng này đã có người dùng', email_taken: 'Email này đã được đăng ký', username_invalid: 'Tên người dùng cần 3–30 ký tự: chữ cái không dấu (a–z), chữ số hoặc dấu gạch dưới',
      email_invalid: 'Email không hợp lệ', years_invalid: 'Số năm kinh nghiệm phải từ 0 đến 99', bad_login: 'Email, tên người dùng hoặc mật khẩu không đúng',
      signin: 'Hãy đăng nhập để tiếp tục', forbidden: 'Tài khoản của bạn không thể làm việc này', not_found: 'Không tìm thấy mục này', too_soon: 'Spar phải bắt đầu sau ít nhất 2 giờ nữa', end_invalid: 'Giờ kết thúc phải sau giờ bắt đầu',
      full: 'Spar đã đủ người', overlap: 'Trùng giờ với một spar khác của bạn', coins: 'Bạn không đủ xu.', join_closed: 'Đã đóng đăng ký: spar bắt đầu trong chưa đầy 15 phút', closed: 'Spar này đã bị hủy', joined_before: 'Bạn đã từng tham gia spar này nên không thể tham gia lại', not_open: 'Spar đã được xác nhận hoặc đã bị hủy nên không thể thay đổi',
      invalid: 'Hãy kiểm tra lại thông tin bạn đã nhập', offline: 'Không kết nối được máy chủ. Hãy chạy python3 server.py rồi thử lại.', other: 'Đã có lỗi xảy ra. Vui lòng thử lại.' },
    sample: 'Dữ liệu mẫu', loading: 'Đang tải...', coins: '{n} xu', noJudge: 'Không có giám khảo', previous: 'Trang trước', next: 'Trang sau',
    rooms: { open: 'Đang mở', mine: 'Spar của tôi', noneOpen: 'Chưa có spar nào sắp tới. Hãy tạo spar đầu tiên!', noneMine: 'Bạn chưa tham gia spar nào.', today: 'Hôm nay', youHost: 'Bạn là chủ phòng', youIn: 'Bạn đã tham gia', notFound: 'Không tìm thấy spar này.', back: 'Quay lại',
      leftNote: 'Bạn đã rời spar này nên không thể tham gia lại.', rejectedNote: 'Bạn đã bị từ chối khỏi spar này nên không thể tham gia lại.', confirmedNote: 'Bạn đã có chỗ. Spar đã xác nhận nên không thể rời hoặc hủy.',
      openHint: 'Spar tự động được xác nhận khi có 1 giám khảo và 4 debater. Nếu chưa đủ người khi đến giờ, spar sẽ bị hủy.', confirmedHint: 'Spar đã được xác nhận.', seekJudge: 'Đang tìm giám khảo...', seekDebaters: 'Chưa có debater nào.', invite: 'Sao chép liên kết mời',
      createTitle: 'Tạo spar', createHint: 'Bạn sẽ là chủ phòng. Mỗi spar theo luật WSDC, có 1 giám khảo và 4 đến 6 debater.', createButton: 'Tạo spar', fee: 'Phí', feeHints: { Free: 'Không cần xu', Paid: '{n} xu mỗi debater, chỉ thu sau khi spar được xác nhận' },
      date: 'Ngày', start: 'Bắt đầu', end: 'Kết thúc', nextDay: 'Kết thúc vào ngày hôm sau.',
      actions: { join: 'Tham gia', leave: 'Rời spar', cancel: 'Hủy spar', remove: 'Loại' },
      ask: { join: 'Bạn sẽ được nhận ngay. Nếu rời đi, bạn không thể tham gia lại spar này.', leave: 'Bạn sẽ không thể tham gia lại spar này.', cancel: 'Spar sẽ bị hủy với tất cả mọi người. Không thể hoàn tác.', remove: '{name} sẽ bị loại và không thể tham gia lại spar này.' },
      payLater: 'Khi spar được xác nhận, bạn sẽ bị trừ {n} xu.', payNow: 'Spar đã được xác nhận nên bạn sẽ bị trừ {n} xu ngay.',
      done: { create: 'Đã tạo spar. Hãy mời mọi người tham gia!', join: 'Bạn đã tham gia spar.', confirmed: 'Bạn đã tham gia và spar đã được xác nhận.', leave: 'Bạn đã rời spar.', cancel: 'Đã hủy spar.', remove: 'Đã loại người này khỏi spar.' } },
    wallet: { title: 'Nạp xu', intro: 'Dùng xu để tham gia các spar trả phí. Không thể đổi xu lại thành tiền.', unit: 'xu', held: '{n} xu đang được giữ cho các spar trả phí chưa xác nhận.', choose: 'Chọn gói xu', rate: '1 xu = {vnd}', pack: 'Gói xu', method: 'Thanh toán qua', paidHint: 'Mỗi spar trả phí tốn {n} xu.', next: 'Tiếp tục',
      history: 'Lịch sử xu', columns: ['Thời gian', 'Loại', 'Xu', 'Số dư', 'Chi tiết'], none: 'Chưa có giao dịch nào.', confirm: 'Xác nhận nạp xu', total: 'Tổng tiền', demo: 'Đây là bản demo: bạn không phải trả tiền thật. Bấm nút bên dưới để giả lập thanh toán.', paid: 'Tôi đã thanh toán (demo)', done: 'Đã nạp {n} xu.',
      notDebater: 'Chỉ debater cần xu. Giám khảo tham gia miễn phí.', signIn: 'Hãy đăng nhập bằng tài khoản debater để nạp xu.' },
    data: { nav: 'Dữ liệu', title: 'Dữ liệu Debatiom', intro: '7 bảng, ghi lại hoạt động từ {from} đến {to}. Trang này chỉ hiển thị số tổng hợp, không có thông tin cá nhân.', introNew: '7 bảng. Trang này chỉ hiển thị số tổng hợp, không có thông tin cá nhân.',
      rows: '{n} dòng', columns: 'Các cột ({n})', column: 'Cột', key: 'Khóa', meaning: 'Ý nghĩa', numbers: 'Các con số chính', measure: 'Chỉ số', count: 'Số lượng', min: 'Nhỏ nhất', median: 'Trung vị', mean: 'Trung bình', max: 'Lớn nhất',
      measures: { balance: 'Số dư của debater (xu)', years: 'Kinh nghiệm của giám khảo (năm)', topup: 'Mỗi lần nạp tiền (VND)', sparMinutes: 'Thời lượng spar (phút)', visitMinutes: 'Thời lượng truy cập (phút)' } },
    admin: { nav: 'Quản trị', title: 'Quản trị', intro: 'Chỉ xem. Mã băm mật khẩu luôn được ẩn.', search: 'Tìm trong bảng này', total: '{n} dòng', none: 'Không có dòng nào phù hợp', denied: 'Trang này chỉ dành cho quản trị viên.' },
  },
  en: {
    role: 'Who are you signing up as?', roleRequired: 'Choose whether you are a debater or a judge', roles: { Debater: 'Debater', Judge: 'Judge', Admin: 'Admin' },
    roleHints: { Debater: 'I want to debate in spars', Judge: 'I want to judge spars' },
    fields: { city: 'City', institution: 'School level', experience: 'Debating experience', channel: 'How did you hear about us?', language: 'Language', motionType: 'Motion type', motionTopic: 'Topic', judgeLevel: 'Judge level', years: 'Years of experience' },
    choose: 'Choose...', choiceRequired: 'Please answer every question', loginName: 'Email or username',
    created: 'Account created. You are signed in.', logout: 'Log out', noGoogle: 'This demo does not support Google. Please use the form.',
    noEmail: 'This demo does not send emails.', notBuilt: 'This demo does not have that feature yet.',
    errors: { username_taken: 'That username is already taken', email_taken: 'That email is already registered', username_invalid: 'Usernames need 3–30 characters: a–z, digits or underscores',
      email_invalid: 'That email address is not valid', years_invalid: 'Years of experience must be from 0 to 99', bad_login: 'Wrong email, username or password',
      signin: 'Please sign in to continue', forbidden: 'Your account cannot do this', not_found: 'That could not be found', too_soon: 'A spar must start at least 2 hours from now', end_invalid: 'The end must be after the start',
      full: 'This spar is full', overlap: 'It overlaps another of your spars', coins: 'You do not have enough coins.', join_closed: 'Joining is closed: it starts in under 15 minutes', closed: 'This spar was cancelled', joined_before: 'You were in this spar before, so you cannot join again', not_open: 'This spar is confirmed or cancelled, so it cannot be changed',
      invalid: 'Please check what you entered', offline: 'Cannot reach the server. Run python3 server.py and try again.', other: 'Something went wrong. Please try again.' },
    sample: 'Sample data', loading: 'Loading...', coins: '{n} coins', noJudge: 'No judge', previous: 'Previous page', next: 'Next page',
    rooms: { open: 'Open', mine: 'My spars', noneOpen: 'No upcoming spars yet. Create the first one!', noneMine: 'You have not joined any spars yet.', today: 'Today', youHost: 'You are the host', youIn: 'You are in', notFound: 'This spar could not be found.', back: 'Go back',
      leftNote: 'You left this spar, so you cannot join it again.', rejectedNote: 'You were rejected from this spar, so you cannot join it again.', confirmedNote: 'You have a place. The spar is confirmed, so nobody can leave or cancel it.',
      openHint: 'The spar is confirmed automatically once it has 1 judge and 4 debaters. If it is still short of people at its start time, it is cancelled.', confirmedHint: 'This spar is confirmed.', seekJudge: 'Looking for a judge...', seekDebaters: 'No debaters yet.', invite: 'Copy invite link',
      createTitle: 'Create a spar', createHint: 'You will be the host. Every spar uses the WSDC format, with 1 judge and 4 to 6 debaters.', createButton: 'Create spar', fee: 'Fee', feeHints: { Free: 'No coins needed', Paid: '{n} coins per debater, taken when the spar is confirmed' },
      date: 'Date', start: 'Start', end: 'End', nextDay: 'Ends the next day.',
      actions: { join: 'Join', leave: 'Leave spar', cancel: 'Cancel spar', remove: 'Remove' },
      ask: { join: 'You will be accepted at once. If you leave, you cannot join this spar again.', leave: 'You will not be able to join this spar again.', cancel: 'The spar will be cancelled for everyone. This cannot be undone.', remove: '{name} will be removed and cannot join this spar again.' },
      payLater: '{n} coins will be taken when the spar is confirmed.', payNow: 'This spar is already confirmed, so {n} coins will be taken now.',
      done: { create: 'Spar created. Invite people to join!', join: 'You joined the spar.', confirmed: 'You joined, and the spar is confirmed.', leave: 'You left the spar.', cancel: 'Spar cancelled.', remove: 'That person was removed from the spar.' } },
    wallet: { title: 'Top up', intro: 'Use coins to join Paid spars. Coins cannot be turned back into money.', unit: 'coins', held: '{n} coins are held for Paid spars that are not confirmed yet.', choose: 'Choose a pack', rate: '1 coin = {vnd}', pack: 'Coin pack', method: 'Pay with', paidHint: 'Each Paid spar costs {n} coins.', next: 'Continue',
      history: 'Coin history', columns: ['Time', 'Type', 'Coins', 'Balance', 'Details'], none: 'No transactions yet.', confirm: 'Confirm your top-up', total: 'Total', demo: 'This is a demo: you do not pay real money. Press the button below to simulate the payment.', paid: "I've paid (demo)", done: '{n} coins added.',
      notDebater: 'Only debaters need coins. Judges take part for free.', signIn: 'Sign in as a debater to top up.' },
    data: { nav: 'Data', title: 'Debatiom data', intro: '7 tables covering activity from {from} to {to}. This page shows totals only, with no personal details.', introNew: '7 tables. This page shows totals only, with no personal details.',
      rows: '{n} rows', columns: 'Columns ({n})', column: 'Column', key: 'Key', meaning: 'Meaning', numbers: 'Key numbers', measure: 'Measure', count: 'Count', min: 'Lowest', median: 'Median', mean: 'Average', max: 'Highest',
      measures: { balance: 'Debater balance (coins)', years: 'Judge experience (years)', topup: 'Each top-up (VND)', sparMinutes: 'Spar length (minutes)', visitMinutes: 'Visit length (minutes)' } },
    admin: { nav: 'Admin', title: 'Admin', intro: 'View only. Password hashes are always hidden.', search: 'Search this table', total: '{n} rows', none: 'No matching rows', denied: 'This page is for admins only.' },
  },
};

/* Choices in forms. Must match CHOICES in server.py. */
const CHOICES = {
  city: ['Hanoi', 'Ho Chi Minh City', 'Hai Phong', 'Da Nang', 'Can Tho', 'Hue', 'Other'],
  institution: ['Junior High School', 'High School', 'Other'],
  experience: ['Novice', 'Intermediate', 'Advanced'],
  channel: ['Facebook', 'TikTok', 'Google', 'FriendReferral', 'SchoolClub', 'Other'],
  judgeLevel: ['Regional', 'National', 'International'],
  language: ['English', 'Vietnamese'],
  motionType: ['Prepared', 'Impromptu'],
  motionTopic: ['Education', 'Society', 'Technology', 'Economics', 'Environment', 'Politics'],
  method: ['BankApp', 'EWallet'],
};

/* Stored value -> [Vietnamese, English]. Values that are missing here are shown as stored. */
const VALUES = {
  Hanoi: ['Hà Nội', 'Hanoi'], 'Ho Chi Minh City': ['TP. Hồ Chí Minh', 'Ho Chi Minh City'], 'Hai Phong': ['Hải Phòng', 'Hai Phong'], 'Da Nang': ['Đà Nẵng', 'Da Nang'], 'Can Tho': ['Cần Thơ', 'Can Tho'], Hue: ['Huế', 'Hue'], Other: ['Khác', 'Other'],
  'Junior High School': ['THCS', 'Junior high school'], 'High School': ['THPT', 'High school'], Novice: ['Mới bắt đầu', 'Novice'], Intermediate: ['Trung cấp', 'Intermediate'], Advanced: ['Nâng cao', 'Advanced'],
  FriendReferral: ['Bạn bè giới thiệu', 'A friend'], SchoolClub: ['Câu lạc bộ trường', 'School club'], Regional: ['Khu vực', 'Regional'], National: ['Quốc gia', 'National'], International: ['Quốc tế', 'International'],
  Judge: ['Giám khảo', 'Judge'], Confirmed: ['Đã xác nhận', 'Confirmed'], Cancelled: ['Đã hủy', 'Cancelled'], TooFewDebaters: ['Thiếu debater', 'Too few debaters'], HostCancelled: ['Chủ phòng hủy', 'Host cancelled'],
  NoJudge: ['Không có giám khảo', 'No judge'], NoJudgeTooFewDebaters: ['Thiếu cả giám khảo và debater', 'No judge and too few debaters'], Paid: ['Trả phí', 'Paid'], Free: ['Miễn phí', 'Free'], English: ['Tiếng Anh', 'English'], Vietnamese: ['Tiếng Việt', 'Vietnamese'],
  Prepared: ['Chuẩn bị trước', 'Prepared'], Impromptu: ['Ứng biến', 'Impromptu'], Education: ['Giáo dục', 'Education'], Society: ['Xã hội', 'Society'], Technology: ['Công nghệ', 'Technology'], Economics: ['Kinh tế', 'Economics'], Environment: ['Môi trường', 'Environment'], Politics: ['Chính trị', 'Politics'],
  Proposition: ['Ủng hộ', 'Proposition'], Opposition: ['Phản đối', 'Opposition'], Accepted: ['Được nhận', 'Accepted'], Rejected: ['Bị từ chối', 'Rejected'], Exited: ['Đã rời', 'Left'], Search: ['Tìm kiếm', 'Search'], InviteLink: ['Liên kết mời', 'Invite link'], Present: ['Có mặt', 'Present'], Late: ['Đến muộn', 'Late'], NoShow: ['Vắng mặt', 'No-show'],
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
    ['Spar_ID', 'PK', 'Mã trận spar', 'Spar code'], ['Spar_Status', '', 'Đã xác nhận hoặc đã hủy, trống khi đang mở', 'Confirmed or cancelled, empty while open'], ['Fee_Mode', '', 'Miễn phí hoặc trả phí', 'Free or paid'], ['Start_Time', '', 'Giờ bắt đầu', 'Start time'], ['End_Time', '', 'Giờ kết thúc', 'End time'],
    ['Fee_Coins', '', 'Phí tính bằng xu, 0 nếu miễn phí', 'Fee in coins, 0 when free'], ['Language', '', 'Ngôn ngữ tranh biện', 'Debate language'], ['Motion_Type', '', 'Kiến nghị chuẩn bị trước hoặc ứng biến', 'Motion prepared in advance or impromptu'], ['Motion_Topic', '', 'Chủ đề của kiến nghị', 'Topic of the motion'],
    ['Confirmed_At', '', 'Thời điểm xác nhận, trống nếu chưa xác nhận', 'When it was confirmed, empty if it was not'], ['Cancel_Reason', '', 'Lý do hủy, trống nếu không bị hủy', 'Why it was cancelled, empty if it was not']] },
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
