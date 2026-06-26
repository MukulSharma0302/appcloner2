'use client';
import { useRouter } from 'next/navigation';
import { IoArrowBack } from 'react-icons/io5';

// href prop: if provided, navigates to that route with scroll disabled (no jump animation).
// Used by footer pages so going back lands cleanly at the top of home.
// Without href, falls back to router.back() for in-app navigation (e.g. service pages).
export default function BackButton({ href }) {
  const router = useRouter();

  const handleClick = () => {
    if (href) {
      router.push(href, { scroll: false });
    } else {
      router.back();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center justify-center p-2 rounded-lg text-[#2b3e45] hover:text-[#e87a24] hover:bg-orange-50/50 transition-all duration-200 cursor-pointer"
      aria-label="Go back"
    >
      <IoArrowBack size={22} />
    </button>
  );
}
