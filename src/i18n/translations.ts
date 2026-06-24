export type Locale = "es" | "en" | "zh";

export const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  zh: "中文",
};

export const localeFlags: Record<Locale, string> = {
  es: "🇪🇸",
  en: "🇺🇸",
  zh: "🇨🇳",
};

export interface Translations {
  admin: {
    title: string;
    menuManagement: string;
    orderManagement: string;
    price: string;
    stock: string;
    available: string;
    unavailable: string;
    resetToDefault: string;
    resetConfirm: string;
    orderId: string;
    customer: string;
    items: string;
    total: string;
    date: string;
    status: string;
    changeStatus: string;
    deleteOrder: string;
    deleteConfirm: string;
    noOrders: string;
    password: string;
    login: string;
    wrongPassword: string;
    logout: string;
    pending: string;
    confirmed: string;
    preparing: string;
    ready: string;
    completed: string;
    cancelled: string;
    save: string;
    cancel: string;
    edit: string;
    name: string;
    category: string;
    image: string;
    actions: string;
  };
}

const es: Translations = {
  admin: {
    title: "Panel de Administración",
    menuManagement: "Gestión de Menú",
    orderManagement: "Gestión de Pedidos",
    price: "Precio",
    stock: "Stock",
    available: "Disponible",
    unavailable: "No disponible",
    resetToDefault: "Restaurar por defecto",
    resetConfirm: "¿Restaurar menú a valores por defecto?",
    orderId: "ID del Pedido",
    customer: "Cliente",
    items: "Artículos",
    total: "Total",
    date: "Fecha",
    status: "Estado",
    changeStatus: "Cambiar estado",
    deleteOrder: "Eliminar pedido",
    deleteConfirm: "¿Eliminar este pedido?",
    noOrders: "No hay pedidos",
    password: "Contraseña",
    login: "Iniciar sesión",
    wrongPassword: "Contraseña incorrecta",
    logout: "Cerrar sesión",
    pending: "Pendiente",
    confirmed: "Confirmado",
    preparing: "Preparando",
    ready: "Listo",
    completed: "Completado",
    cancelled: "Cancelado",
    save: "Guardar",
    cancel: "Cancelar",
    edit: "Editar",
    name: "Nombre",
    category: "Categoría",
    image: "Imagen",
    actions: "Acciones",
  },
};

const en: Translations = {
  admin: {
    title: "Admin Dashboard",
    menuManagement: "Menu Management",
    orderManagement: "Order Management",
    price: "Price",
    stock: "Stock",
    available: "Available",
    unavailable: "Unavailable",
    resetToDefault: "Reset to Default",
    resetConfirm: "Reset menu to default values?",
    orderId: "Order ID",
    customer: "Customer",
    items: "Items",
    total: "Total",
    date: "Date",
    status: "Status",
    changeStatus: "Change status",
    deleteOrder: "Delete Order",
    deleteConfirm: "Delete this order?",
    noOrders: "No orders yet",
    password: "Password",
    login: "Login",
    wrongPassword: "Wrong password",
    logout: "Logout",
    pending: "Pending",
    confirmed: "Confirmed",
    preparing: "Preparing",
    ready: "Ready",
    completed: "Completed",
    cancelled: "Cancelled",
    save: "Save",
    cancel: "Cancel",
    edit: "Edit",
    name: "Name",
    category: "Category",
    image: "Image",
    actions: "Actions",
  },
};

const zh: Translations = {
  admin: {
    title: "管理后台",
    menuManagement: "菜单管理",
    orderManagement: "订单管理",
    price: "价格",
    stock: "库存",
    available: "上架",
    unavailable: "下架",
    resetToDefault: "恢复默认",
    resetConfirm: "确定恢复菜单为默认值？",
    orderId: "订单号",
    customer: "客户",
    items: "商品",
    total: "合计",
    date: "日期",
    status: "状态",
    changeStatus: "更改状态",
    deleteOrder: "删除订单",
    deleteConfirm: "确定删除此订单？",
    noOrders: "暂无订单",
    password: "密码",
    login: "登录",
    wrongPassword: "密码错误",
    logout: "退出登录",
    pending: "待确认",
    confirmed: "已确认",
    preparing: "制作中",
    ready: "待取餐",
    completed: "已完成",
    cancelled: "已取消",
    save: "保存",
    cancel: "取消",
    edit: "编辑",
    name: "名称",
    category: "分类",
    image: "图片",
    actions: "操作",
  },
};

export const translations: Record<Locale, Translations> = { es, en, zh };
