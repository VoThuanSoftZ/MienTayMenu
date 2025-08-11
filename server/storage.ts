import { type MenuItem, type InsertMenuItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<any | undefined>;
  getUserByUsername(username: string): Promise<any | undefined>;
  createUser(user: any): Promise<any>;
  getAllMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  searchMenuItems(query: string): Promise<MenuItem[]>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
}

export class MemStorage implements IStorage {
  private users: Map<string, any>;
  private menuItems: Map<string, MenuItem>;

  constructor() {
    this.users = new Map();
    this.menuItems = new Map();
    this.initializeMenuData();
  }

  private initializeMenuData() {
    const sampleMenuItems: MenuItem[] = [
      {
        id: randomUUID(),
        name: "Cá Kho Tộ",
        description: "Cá tươi kho cùng nước dừa thơm",
        category: "kho",
        priceSmall: 60000,
        priceMedium: 110000,
        priceLarge: 150000,
        imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Rau Muống Xào Tỏi",
        description: "Rau muống tươi xào tỏi thơm phức",
        category: "xao",
        priceSmall: 40000,
        priceMedium: 60000,
        priceLarge: 80000,
        imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Canh Chua Cá",
        description: "Canh chua truyền thống miền Tây",
        category: "canh",
        priceSmall: 70000,
        priceMedium: 120000,
        priceLarge: 180000,
        imageUrl: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Chả Giò Miền Tây",
        description: "Chả giò cuốn bánh tráng tươi",
        category: "chien",
        priceSmall: 50000,
        priceMedium: 80000,
        priceLarge: 120000,
        imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Lẩu Mắm",
        description: "Lẩu mắm đặc sản miền Tây",
        category: "lau",
        priceSmall: 150000,
        priceMedium: 250000,
        priceLarge: 350000,
        imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Thịt Kho Tàu",
        description: "Thịt ba rọi kho nước dừa tươi",
        category: "kho",
        priceSmall: 80000,
        priceMedium: 130000,
        priceLarge: 180000,
        imageUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Bò Xào Sả Ớt",
        description: "Bò tươi xào sả ớt cay thơm",
        category: "xao",
        priceSmall: 90000,
        priceMedium: 140000,
        priceLarge: 190000,
        imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Cà Phê Sữa Đá",
        description: "Cà phê rang xay truyền thống",
        category: "giai-khat",
        priceSmall: 25000,
        priceMedium: 30000,
        priceLarge: 35000,
        imageUrl: "https://images.unsplash.com/photo-1545665225-b23b99e4d45e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Canh Khổ Qua Nhồi Tôm",
        description: "Khổ qua nhồi tôm thịt thanh mát",
        category: "canh",
        priceSmall: 80000,
        priceMedium: 120000,
        priceLarge: 160000,
        imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Cá Tai Tượng Chiên",
        description: "Cá tai tượng chiên giòn đặc sản",
        category: "chien",
        priceSmall: 120000,
        priceMedium: 180000,
        priceLarge: 250000,
        imageUrl: "https://images.unsplash.com/photo-1544473244-f6895e69ad8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Nước Dừa Tươi",
        description: "Dừa tươi mát lành miền Tây",
        category: "giai-khat",
        priceSmall: 20000,
        priceMedium: 25000,
        priceLarge: 30000,
        imageUrl: "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      },
      {
        id: randomUUID(),
        name: "Cơm Niêu Chà Bông",
        description: "Cơm niêu truyền thống thơm ngon",
        category: "lau",
        priceSmall: 45000,
        priceMedium: 65000,
        priceLarge: 85000,
        imageUrl: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
      }
    ];

    sampleMenuItems.forEach(item => {
      this.menuItems.set(item.id, item);
    });
  }

  async getUser(id: string): Promise<any | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<any | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: any): Promise<any> {
    const id = randomUUID();
    const user: any = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      item => item.category === category
    );
  }

  async searchMenuItems(query: string): Promise<MenuItem[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.menuItems.values()).filter(
      item => 
        item.name.toLowerCase().includes(lowercaseQuery) ||
        item.description.toLowerCase().includes(lowercaseQuery)
    );
  }

  async createMenuItem(insertItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const item: MenuItem = { ...insertItem, id };
    this.menuItems.set(id, item);
    return item;
  }
}

export const storage = new MemStorage();
