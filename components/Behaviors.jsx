"use client";

// Thay cho jQuery + Bootstrap cũ: slider, menu di động, menu dính, nút lên đầu trang.
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SPEED = 600; // thời gian chuyển ảnh, khớp với CSS
const INTERVAL = 8000;

function slide(carousel, dir) {
  if (carousel.dataset.busy) return;
  const items = [...carousel.querySelectorAll(".carousel-inner > .item")];
  const i = items.findIndex((el) => el.classList.contains("active"));
  if (i < 0 || items.length < 2) return;
  const from = items[i];
  const to = items[(i + (dir === "next" ? 1 : -1) + items.length) % items.length];
  const way = dir === "next" ? "left" : "right";

  carousel.dataset.busy = "1";
  to.classList.add(dir);
  void to.offsetWidth; // buộc trình duyệt vẽ lại để chạy hiệu ứng
  from.classList.add(way);
  to.classList.add(way);
  setTimeout(() => {
    to.classList.remove(dir, way);
    to.classList.add("active");
    from.classList.remove("active", way);
    delete carousel.dataset.busy;
  }, SPEED);
}

export default function Behaviors() {
  const path = usePathname();

  useEffect(() => {
    const timers = [...document.querySelectorAll(".carousel")].map((c) =>
      setInterval(() => {
        if (!c.matches(":hover") && !document.hidden) slide(c, "next");
      }, INTERVAL)
    );
    return () => timers.forEach(clearInterval);
  }, [path]);

  useEffect(() => {
    const onClick = (e) => {
      const control = e.target.closest(".carousel-control");
      if (control) {
        e.preventDefault();
        slide(control.closest(".carousel"), control.dataset.slide);
        return;
      }
      if (e.target.closest('[data-toggle="collapse"]')) {
        e.preventDefault();
        const menu = document.querySelector(".nav-collapse");
        if (menu) menu.style.display = menu.classList.toggle("in") ? "block" : "";
        return;
      }
      if (e.target.closest("#to-the-top")) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    const nav = document.querySelector(".navbar-inverse");
    const top = nav ? nav.getBoundingClientRect().top + window.scrollY : 0;
    const onScroll = () => {
      if (nav && nav.offsetHeight < window.innerHeight) {
        nav.classList.toggle("navbar-fixed-top", window.scrollY >= top && window.scrollY > 0);
      }
    };

    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
