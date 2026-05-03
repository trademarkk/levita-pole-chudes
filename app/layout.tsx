import type { Metadata } from "next";
import "@/src/styles/index.css";

export const metadata: Metadata = {
  title: "Поле Чудес",
  description: "Внутренняя мотивационная игра для продаж",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
