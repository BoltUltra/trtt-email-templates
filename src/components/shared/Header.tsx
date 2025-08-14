import Image from "next/image";

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="bg-white px-6 pt-16 text-start">
      <h1 className="text-lg font-medium text-gray-900">{title}</h1>
      <div className="mt-6 flex justify-start ">
        <Image
          src="assets/images/logo.svg"
          alt="TravelRTT Logo"
          width={40}
          height={30}
        />
      </div>
    </header>
  );
}
