
"use client";

import { useEffect, useState } from "react";

interface Sponsor {
  _id: string;
  name: string;
  amount: number;
  message?: string;
  createdAt: string;
}

export default function Home() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSponsors() {
      try {
        const response = await fetch("/api/sponsors");

        if (!response.ok) {
          throw new Error("후원자 목록을 불러오지 못했습니다.");
        }

        const data = await response.json();
        setSponsors(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "오류가 발생했습니다."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchSponsors();
  }, []);

  return (
    <main className="min-h-screen bg-white px-6 py-16 text-gray-900">
      <div className="mx-auto max-w-2xl">
        <header className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium tracking-[0.3em] text-gray-400">
            THANK YOU FOR YOUR SUPPORT
          </p>

          <h1 className="text-4xl font-bold tracking-tight">
            후원자 명단
          </h1>

          <p className="mt-4 text-gray-500">
            소중한 후원에 진심으로 감사드립니다.
          </p>
        </header>

        <section>
          <div className="mb-5 flex items-center justify-between border-b pb-4">
            <h2 className="text-lg font-semibold">전체 후원자</h2>
            <span className="text-sm text-gray-400">
              총 {sponsors.length}명
            </span>
          </div>

          {loading ? (
            <p className="py-12 text-center text-gray-400">
              후원자 목록을 불러오는 중...
            </p>
          ) : error ? (
            <p className="py-12 text-center text-red-500">{error}</p>
          ) : sponsors.length === 0 ? (
            <p className="py-12 text-center text-gray-400">
              아직 등록된 후원자가 없습니다.
            </p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {sponsors.map((sponsor) => (
                <li
                  key={sponsor._id}
                  className="flex items-center justify-between gap-4 py-5"
                >
                  <div>
                    <p className="font-medium">{sponsor.name}</p>

                    {sponsor.message && (
                      <p className="mt-1 text-sm text-gray-400">
                        {sponsor.message}
                      </p>
                    )}
                  </div>

                  <span className="shrink-0 font-semibold tabular-nums">
                    {sponsor.amount.toLocaleString("ko-KR")}원
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="mt-16 border-t pt-8 text-center text-sm text-gray-400">
          모든 후원자분께 감사드립니다.
        </footer>
      </div>
    </main>
  );
}
