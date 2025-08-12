// mockQueryClient.ts
import { QueryClient } from "@tanstack/react-query";

export function createMockQueryClient() {
    const sampleMenuItems = [
        {
            id: "1",
            name: "Cá Kho Tộ",
            description: "Cá tươi kho cùng nước dừa thơm",
            category: "kho",
            priceSmall: 60000,
            priceMedium: 110000,
            priceLarge: 150000,
            imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&h=400",
        },
        {
            id: "2",
            name: "Rau Muống Xào Tỏi",
            description: "Rau muống tươi xào tỏi thơm phức",
            category: "xao",
            priceSmall: 40000,
            priceMedium: 60000,
            priceLarge: 80000,
            imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&h=400",
        },
    ];

    return new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
                queryFn: async ({ queryKey }) => {
                    const path = queryKey[0] as string;

                    if (path === "/api/menu") {
                        return sampleMenuItems;
                    }
                    if (path.startsWith("/api/menu/category/")) {
                        const category = path.split("/").pop();
                        return sampleMenuItems.filter((i) => i.category === category);
                    }
                    if (path.startsWith("/api/menu/search")) {
                        const q = decodeURIComponent(path.split("?q=").pop() || "");
                        return sampleMenuItems.filter((i) =>
                            i.name.toLowerCase().includes(q.toLowerCase())
                        );
                    }

                    return [];
                },
            },
        },
    });
}
