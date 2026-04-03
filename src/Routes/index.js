import Home from '../pages/Home';
import MovieDetail from '../pages/MovieDetail';
import Phim from '../pages/Phim';
import PhimBo from '../pages/Phim/PhimBo';
import PhimTheLoai from '../pages/Phim/PhimTheLoai';
import PhimGoi from '../pages/Phim/PhimGoi';
import PhimQuocGia from '../pages/Phim/PhimQuocGia';
import SearchResult from '../pages/SearchResult';
import TaiKhoan from '../pages/Auth/InfoAuth';
import PaymentPage from '../pages/Auth/Payment';
// import Live from '../pages/Live';
// import WatchLive from '../pages/WatchLive';
// //config
import config from '../config/index';

const publicRoute = [
    { path: config.routes.home, component: Home },
    { path: config.routes.movie_detail, component: MovieDetail },
    { path: config.routes.phim_bo, component: PhimBo },
    { path: config.routes.phim_le, component: Phim },
    { path: config.routes.the_loai, component: PhimTheLoai },
    { path: config.routes.quoc_gia, component: PhimQuocGia },
    { path: config.routes.phim_goi, component: PhimGoi },
    { path: '/tim-kiem', component: SearchResult },
    { path: config.routes.tai_khoan, component: TaiKhoan },
    { path: config.routes.thanh_toan, component: PaymentPage },
    // { path: config.routes.live, component: Live },
    // { path: config.routes.watch_live, component: WatchLive },
];

// const privateRoute = [
//     { path: config.routes.adminDashBoard, component: Dashboard, protected: ProtectedRoute },
//     // blogs
//     {
//         path: config.routes.adminBlogs,
//         component: BlogsInAdmin,
//         protected: ProtectedRoute,
//         permission: 'blogs-view',
//     },
//     {
//         path: config.routes.adminAddBlogs,
//         component: AddBlog,
//         protected: ProtectedRoute,
//         permission: 'blogs-create',
//     },
//     {
//         path: config.routes.adminDetailBlogs,
//         component: DetailBlog,
//         protected: ProtectedRoute,
//     },
//     {
//         path: config.routes.adminEditBlogs,
//         component: EditBlog,
//         protected: ProtectedRoute,
//         permission: 'blogs-edit',
//     },

//     // blogs-category
//     {
//         path: config.routes.adminBlogsCategory,
//         component: BlogsCategoryInAdmin,
//         protected: ProtectedRoute,
//         permission: 'blogs-category-view',
//     },
//     {
//         path: config.routes.adminAddBlogsCategory,
//         component: AddBlogCategory,
//         protected: ProtectedRoute,
//         permission: 'blogs-category-create',
//     },
//     {
//         path: config.routes.adminDetailBlogsCategory,
//         component: DetailBlogCategory,
//         protected: ProtectedRoute,
//     },
//     {
//         path: config.routes.adminEditBlogsCategory,
//         component: EditBlogCategory,
//         protected: ProtectedRoute,
//         permission: 'blogs-category-edit',
//     },

//     // products
//     {
//         path: config.routes.adminProducts,
//         component: ProductInAdmin,
//         protected: ProtectedRoute,
//         permission: 'products-view',
//     },
//     {
//         path: config.routes.adminAddProducts,
//         component: AddProducts,
//         protected: ProtectedRoute,
//         permission: 'products-create',
//     },
//     {
//         path: config.routes.adminDetailProducts,
//         component: DetailProducts,
//         protected: ProtectedRoute,
//     },
//     {
//         path: config.routes.adminEditProducts,
//         component: EditProducts,
//         protected: ProtectedRoute,
//         permission: 'products-edit',
//     },

//     // products-category
//     {
//         path: config.routes.adminProductsCategory,
//         component: ProductsCategory,
//         protected: ProtectedRoute,
//         permission: 'products-category-view',
//     },
//     {
//         path: config.routes.adminAddProductsCategory,
//         component: AddProductsCategory,
//         protected: ProtectedRoute,
//         permission: 'products-category-create',
//     },
//     { path: config.routes.adminDetailProductsCategory, component: DetailProductsCategory, protected: ProtectedRoute },
//     {
//         path: config.routes.adminEditProductsCategory,
//         component: EditProductsCategory,
//         protected: ProtectedRoute,
//         permission: 'products-category-edit',
//     },

//     // account
//     {
//         path: config.routes.adminAccount,
//         component: Accounts,
//         protected: ProtectedRoute,
//         permission: 'accounts-view',
//     },
//     {
//         path: config.routes.adminAddAccount,
//         component: AddAccounts,
//         protected: ProtectedRoute,
//         permission: 'accounts-create',
//     },
//     { path: config.routes.adminDetailAccount, component: DetailAccounts, protected: ProtectedRoute },
//     {
//         path: config.routes.adminEditAccount,
//         component: EditAccounts,
//         protected: ProtectedRoute,
//         permission: 'accounts-edit',
//     },

//     // order
//     {
//         path: config.routes.adminOrder,
//         component: Order,
//         protected: ProtectedRoute,
//     },
//     {
//         path: config.routes.adminDetailOrder,
//         component: DetailOrder,
//         protected: ProtectedRoute,
//     },

//     // report
//     {
//         path: config.routes.adminReport,
//         component: Report,
//         protected: ProtectedRoute,
//     },
//     // review
//     {
//         path: config.routes.adminReview,
//         component: ReviewInAdmin,
//         protected: ProtectedRoute,
//     },
//     // permission-group
//     {
//         path: config.routes.adminPermissionGroup,
//         component: PermissionGroup,
//         protected: ProtectedRoute,
//         permission: 'role-view',
//     },
//     {
//         path: config.routes.adminAddPermissionGroup,
//         component: AddPermissionGroup,
//         protected: ProtectedRoute,
//         permission: 'role-create',
//     },
//     { path: config.routes.adminDetailPermissionGroup, component: DetailPermissionGroup, protected: ProtectedRoute },
//     {
//         path: config.routes.adminEditPermissionGroup,
//         component: EditPermissionGroup,
//         protected: ProtectedRoute,
//         permission: 'role-edit',
//     },

//     // stock
//     { path: config.routes.adminStock, component: Stock, protected: ProtectedRoute },

//     // role
//     { path: config.routes.adminRole, component: Role, protected: ProtectedRoute, permission: 'role-view' },

//     // auth
//     { path: config.routes.adminAuth, component: Auth, protected: ProtectedRoute },
//     { path: config.routes.adminAddAuth, component: AddAuth, protected: ProtectedRoute },
//     { path: config.routes.adminDetailAuth, component: DetailAuth, protected: ProtectedRoute },
//     { path: config.routes.adminEditAuth, component: EditAuth, protected: ProtectedRoute },

//     // settings
//     { path: config.routes.adminSettings, component: Settings, protected: ProtectedRoute },
//     { path: config.routes.adminInterfaceEditing, component: InterfaceEditing, protected: ProtectedRoute },
// ];

export { publicRoute };
