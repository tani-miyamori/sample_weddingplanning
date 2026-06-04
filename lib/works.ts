export type Work = {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  image: string;
};

/** Unsplash 直リンク（images.unsplash.com） */
export const works: Work[] = [
  {
    id: "garden-light",
    title: "Garden of Light",
    subtitle: "光あふれるガーデンウエディング",
    location: "Karuizawa",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "silk-petals",
    title: "Silk & Petals",
    subtitle: "花びら舞うチャペルセレモニー",
    location: "Tokyo",
    image:
      "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "champagne-toast",
    title: "Champagne Toast",
    subtitle: "シャンパンベージュの大人パーティ",
    location: "Yokohama",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "seaside-vow",
    title: "Seaside Vow",
    subtitle: "海を望むリゾートウエディング",
    location: "Okinawa",
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "rose-gold-hour",
    title: "Rose Gold Hour",
    subtitle: "黄昏に包まれるナイトウエディング",
    location: "Kyoto",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "first-dance",
    title: "First Dance",
    subtitle: "ふたりの最初のダンス",
    location: "Kobe",
    image:
      "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=900&q=80",
  },
];
