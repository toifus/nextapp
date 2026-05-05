import Image from "next/image";
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col">
      <h1>Главная страница</h1>
      <nav className="flex flex-col">
        <Link href="/test">ссыдлка на страницу описания</Link>
        <Link href="/test/test2">Вход куда то там</Link>
        <Link href="/users/profile">Профиль</Link>
        <Link href="/users/profile/setting">Настройки</Link>
      </nav>
    </div>

  );
}
