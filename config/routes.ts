export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		name: 'Quản Lý Điểm Đến',
		path: '/quan-li-diem-den',
		icon: 'SettingOutlined',
		routes: [
			{ path: '/quan-li-diem-den', redirect: '/quan-li-diem-den/TrangChu' },
			{ path: '/quan-li-diem-den/TrangChu', name: 'Trang chủ', component: './QuanLiDiemDen/TrangChu' },
			{ path: '/quan-li-diem-den/kham-pha', name: 'Khám Phá', component: './KhamPha' },
			{ path: '/quan-li-diem-den/lich-trinh', name: 'Lịch Trình', component: './LichTrinh' },
			{ path: '/quan-li-diem-den/ngan-sach', name: 'Ngân Sách', component: './NganSach' },
			{ path: '/quan-li-diem-den/DanhSachDiemDen', name: 'Danh Sách Điểm Đến', component: './QuanLiDiemDen/DanhSachDiemDen' },
			{ path: '/quan-li-diem-den/ThemDiemDen', name: 'Thêm Điểm Đến', component: './QuanLiDiemDen/ThemDiemDen' },
			{ path: '/quan-li-diem-den/ChinhSuaDiemDen/:id', name: 'Chỉnh Sửa Điểm Đến', component: './QuanLiDiemDen/ChinhSuaDiemDen', hideInMenu: true },
			{ path: '/quan-li-diem-den/ThongKe', name: 'Thống Kê', component: './QuanLiDiemDen/ThongKe' },
		],
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	// {
	// 	path: '/guess-number',
	// 	name: 'GuessNumber',
	// 	component: './GuessNumber',
	// 	icon: 'QuestionOutlined',
	// },
	{
	   path: '/todo-list',
	   name: 'TodoList',
	   component: './TodoList',
	   icon: 'UnorderedListOutlined',
	},
	// {
	// 	path: '/oantuti',
	// 	name: 'OanTuTi',
	// 	component: './Oantuti',
	// 	icon: 'ScissorOutlined',
	// },
	// {
	// 	path: '/nganhangcauhoi',
	// 	name: 'Ngân Hàng Câu Hỏi',
	// 	component: './NganHangCauHoi',
	// 	icon: 'BookOutlined',
	// },
	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
