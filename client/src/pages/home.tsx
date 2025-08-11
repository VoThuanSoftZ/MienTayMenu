import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, Search, Soup } from "lucide-react";
import type { MenuItem } from "@shared/schema";

const categories = [
  { id: "all", name: "Tất cả" },
  { id: "canh", name: "Món Canh" },
  { id: "chien", name: "Món Chiên" },
  { id: "xao", name: "Món Xào" },
  { id: "kho", name: "Món Kho" },
  { id: "lau", name: "Lẩu Mắm" },
  { id: "giai-khat", name: "Giải Khát" },
];

function formatPrice(price: number): string {
  return `${(price / 1000).toFixed(0)}k`;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: menuItems, isLoading } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu"],
  });

  const filteredItems = menuItems?.filter((item) => {
    const matchesSearch = searchQuery === "" || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  }) || [];

  return (
    <div className="min-h-screen bg-rice-beige">
      {/* Hero Section */}
      <div className="relative h-64 overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-b from-sunset-gold/80 to-mekong-brown/90"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <div className="bg-white/90 rounded-full p-4 mb-4 shadow-lg">
            <Soup className="w-8 h-8 text-mekong-brown" />
          </div>
          
          <h1 className="text-4xl font-bold text-white mb-2 font-nunito drop-shadow-lg">
            Cơm Nhà
          </h1>
          <p className="text-xl text-white/90 mb-4 font-nunito italic drop-shadow">
            Hương vị truyền thống Miền Tây
          </p>
          
          <div className="flex items-center space-x-6 text-white/90">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">0762 866 767</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">An Giang</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="px-4 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Tìm món ăn..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-3 border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-mekong-brown focus:border-transparent"
            />
          </div>
        </div>

        <div className="px-4 pb-3">
          <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <Badge
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "secondary"}
                className={`whitespace-nowrap cursor-pointer ${
                  selectedCategory === category.id
                    ? "bg-mekong-brown text-white hover:bg-mekong-brown/90"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="px-4 py-6">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="w-full aspect-square bg-gray-200 animate-pulse" />
                <CardContent className="p-3">
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-2" />
                  <div className="h-3 bg-gray-200 rounded animate-pulse mb-2" />
                  <div className="h-3 bg-gray-200 rounded animate-pulse" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden shadow-sm border border-gray-100">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full aspect-square object-cover"
                />
                <CardContent className="p-3">
                  <h3 className="font-semibold text-gray-800 text-sm mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">
                    {item.description}
                  </p>
                  <div className="text-xs text-mekong-brown font-medium">
                    Nhỏ: {formatPrice(item.priceSmall)} | Vừa: {formatPrice(item.priceMedium)} | Lớn: {formatPrice(item.priceLarge)}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && filteredItems.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">Không tìm thấy món ăn nào</p>
          </div>
        )}
      </div>

      {/* Thư Ngỏ Section */}
      <div className="mx-4 mb-6">
        <div className="bg-gradient-to-r from-mekong-brown to-sunset-gold rounded-xl p-6 text-white shadow-lg">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2 font-nunito">Thư Ngỏ</h2>
            <h3 className="text-xl font-semibold mb-4 font-nunito">Cơm Quê Tôi</h3>
            
            <p className="text-sm leading-relaxed mb-4 opacity-90">
              Quý khách có thể yên tâm về chất lượng nguyên liệu và quy trình chế biến của chúng tôi, vì chúng tôi không chỉ là địa điểm 
              ẩm thực mà còn là người bạn đồng hành đáng tin cậy trên hành trình thưởng thức ẩm thực. Chúng tôi hiểu rằng không chỉ 
              là hương vị ngon lành mà còn là sự chân thành và tận tâm trong dịch vụ.
            </p>
            
            <p className="text-sm leading-relaxed opacity-90">
              Đội ngũ nhân viên của chúng tôi luôn sẵn sàng để phục vụ quý khách, tạo nên không gian ấm áp bên gia đình và người thân. 
              Chúng tôi xin gửi lời chào trân trọng và lời cảm ơn sâu sắc đến quý vị đã lựa chọn Cơm Quê Tôi.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-mekong-brown text-white">
        <div className="px-6 py-8">
          <div className="text-center mb-6">
            <div className="bg-white/10 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Soup className="w-8 h-8 text-sunset-gold" />
            </div>
            
            <h3 className="text-xl font-bold font-nunito mb-2">Cơm Quê Tôi</h3>
            <p className="text-sm text-white/80 mb-4 font-nunito italic">Hương vị truyền thống Miền Tây</p>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-center space-x-3">
              <MapPin className="w-4 h-4 text-sunset-gold" />
              <div className="text-sm">
                <p className="font-medium">CN1: 185 Bàu Cát, P.14, Q. Tân Bình, TP.HCM</p>
                <p className="text-white/80">CN2: 208 Tân Sơn Nhì, P. Tân Sơn Nhì, Q. Tân Phú, TP.HCM</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <Phone className="w-4 h-4 text-sunset-gold" />
              <div className="text-sm">
                <p className="font-medium">Hotline: 0937975276 - 0767216621 - 0868585653</p>
              </div>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-white/10">
            <p className="text-xs text-white/60">© Copyright Cơm Quê Tôi. Designed by Ninavn</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
